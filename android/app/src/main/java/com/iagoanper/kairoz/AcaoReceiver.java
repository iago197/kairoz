package com.iagoanper.kairoz;

import android.app.AlarmManager;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/**
 * Recebe os botões das notificações ("Feito", "Adiar 10 min", "Não") sem abrir o app.
 * - Feito: guarda a marcação numa fila, atualiza o widget e fecha o aviso. O app aplica a fila
 *   assim que abrir (ou na hora, se já estiver aberto).
 * - Adiar: fecha o aviso e mostra de novo em 10 minutos.
 * - Não: só fecha o aviso.
 */
public class AcaoReceiver extends BroadcastReceiver {
    static final String PREFS = "KairozAcoes";
    static final String REPOST = "com.iagoanper.kairoz.REPOST";

    @Override
    public void onReceive(Context ctx, Intent it) {
        int nid = it.getIntExtra("nid", 0);
        String acao = it.getStringExtra("acao");
        String src = it.getStringExtra("src");
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);

        if (REPOST.equals(it.getAction())) {
            mostrar(ctx, nid, src);
            return;
        }
        if (nm != null) nm.cancel(nid);
        JSONObject n = null, x = null;
        try {
            n = new JSONObject(src != null ? src : "{}");
            x = n.optJSONObject("extra");
        } catch (Exception e) {
            // aviso sem dados: só fecha
        }
        if ("feito".equals(acao) && x != null) {
            String k = x.optString("k"), id = x.optString("id");
            if (!k.isEmpty() && !id.isEmpty()) {
                enfileirar(ctx, k, id);
                atualizarWidget(ctx, k, x.optInt("c", 1) == 1);
                // cancela os outros avisos da mesma atividade (antecipado, na hora e a pergunta)
                for (String ch : new String[]{"pq", "tq", "hq"}) {
                    int outro = x.optInt(ch, 0);
                    if (outro != 0 && outro != nid) cancelarAgendado(ctx, nm, outro);
                }
                KairozWidgetPlugin.avisarApp();
            }
        } else if ("adiar".equals(acao)) {
            Intent rep = new Intent(ctx, AcaoReceiver.class);
            rep.setAction(REPOST);
            rep.putExtra("nid", nid);
            rep.putExtra("src", src);
            PendingIntent pi = PendingIntent.getBroadcast(ctx, nid, rep, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            long quando = System.currentTimeMillis() + 10 * 60 * 1000L;
            if (am != null) {
                try {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, quando, pi);
                    else am.setExact(AlarmManager.RTC_WAKEUP, quando, pi);
                } catch (SecurityException e) {
                    am.set(AlarmManager.RTC_WAKEUP, quando, pi);
                }
            }
        }
    }

    static void enfileirar(Context ctx, String k, String id) {
        SharedPreferences sp = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        try {
            JSONArray fila = new JSONArray(sp.getString("fila", "[]"));
            SimpleDateFormat iso = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.US);
            iso.setTimeZone(TimeZone.getTimeZone("UTC"));
            JSONObject o = new JSONObject();
            o.put("k", k);
            o.put("id", id);
            o.put("at", iso.format(new Date()));
            fila.put(o);
            sp.edit().putString("fila", fila.toString()).apply();
        } catch (Exception e) {
            // ignora
        }
    }

    /** Soma a atividade feita no widget, sem esperar o app abrir. */
    static void atualizarWidget(Context ctx, String k, boolean conta) {
        SharedPreferences sp = ctx.getSharedPreferences(KairozWidget.PREFS, Context.MODE_PRIVATE);
        try {
            String raw = sp.getString("data", null);
            if (raw == null || !conta) return;
            JSONObject d = new JSONObject(raw);
            if (!k.equals(d.optString("k"))) return;
            int tot = d.optInt("tot"), feitas = Math.min(tot, d.optInt("feitas") + 1);
            if (tot <= 0) return;
            int pct = Math.round(feitas * 100f / tot), lim = d.optInt("lim", 80);
            d.put("feitas", feitas);
            d.put("pct", pct);
            JSONArray sem = d.optJSONArray("sem");
            int wi = d.optInt("wi", -1);
            if (sem != null && wi >= 0 && wi < sem.length()) sem.put(wi, pct);
            if (!d.optBoolean("ok") && pct >= lim) {
                d.put("ok", true);
                d.put("seq", d.optInt("seq") + 1);
                d.put("folga", 0);
            }
            sp.edit().putString("data", d.toString()).apply();
            KairozWidget.atualizarTodos(ctx);
        } catch (Exception e) {
            // ignora
        }
    }

    /** Cancela a pergunta "Conseguiu fazer?" que ainda ia chegar para essa atividade. */
    static void cancelarAgendado(Context ctx, NotificationManager nm, int id) {
        try {
            Intent i = new Intent();
            i.setClassName(ctx.getPackageName(), "com.capacitorjs.plugins.localnotifications.TimedNotificationPublisher");
            int fl = PendingIntent.FLAG_NO_CREATE;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) fl |= PendingIntent.FLAG_MUTABLE;
            PendingIntent pi = PendingIntent.getBroadcast(ctx, id, i, fl);
            if (pi != null) {
                AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
                if (am != null) am.cancel(pi);
                pi.cancel();
            }
            if (nm != null) nm.cancel(id);
        } catch (Exception e) {
            // ignora
        }
    }

    /** Mostra de novo o aviso adiado, com os mesmos botões. */
    static void mostrar(Context ctx, int nid, String src) {
        try {
            JSONObject n = new JSONObject(src != null ? src : "{}");
            Intent abrir = new Intent(ctx, MainActivity.class);
            abrir.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent piAbrir = PendingIntent.getActivity(ctx, nid, abrir, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, "rotina")
                .setSmallIcon(R.drawable.ic_stat_kairoz)
                .setColor(0xFFD36BFF)
                .setContentTitle(n.optString("title", "Kairoz"))
                .setContentText(n.optString("body", ""))
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setAutoCancel(true)
                .setContentIntent(piAbrir);
            String[][] botoes = {{"feito", "Feito"}, {"adiar", "Adiar 10 min"}};
            for (String[] bt : botoes) {
                Intent a = new Intent(ctx, AcaoReceiver.class);
                a.putExtra("nid", nid);
                a.putExtra("acao", bt[0]);
                a.putExtra("src", src);
                PendingIntent pa = PendingIntent.getBroadcast(ctx, nid + bt[0].hashCode(), a, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                b.addAction(0, bt[1], pa);
            }
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(nid, b.build());
        } catch (Exception e) {
            // ignora
        }
    }
}
