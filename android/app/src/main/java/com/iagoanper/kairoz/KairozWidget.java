package com.iagoanper.kairoz;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;

public class KairozWidget extends AppWidgetProvider {
    static final String PREFS = "KairozWidget";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) {
            updateWidget(ctx, mgr, id);
        }
    }

    static void updateWidget(Context ctx, AppWidgetManager mgr, int id) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.kairoz_widget);
        String label = "Kairoz";
        String titulo = "Abra o app para carregar sua rotina";
        String hora = "";
        String resumo = "";
        try {
            String raw = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("data", null);
            if (raw != null) {
                JSONObject o = new JSONObject(raw);
                SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
                Calendar c = Calendar.getInstance();
                String hoje = df.format(c.getTime());
                c.add(Calendar.DATE, 1);
                String amanha = df.format(c.getTime());
                String agora = new SimpleDateFormat("HH:mm", Locale.US).format(new Date());
                JSONObject dias = o.optJSONObject("dias");
                JSONArray lista = dias != null ? dias.optJSONArray(hoje) : null;
                int tot = 0;
                int feitas = 0;
                JSONObject cur = null;
                JSONObject nxt = null;
                if (lista != null) {
                    for (int i = 0; i < lista.length(); i++) {
                        JSONObject b = lista.getJSONObject(i);
                        boolean d = b.optBoolean("d");
                        String ini = b.optString("i");
                        String fim = b.optString("f");
                        if (b.optBoolean("c")) {
                            tot++;
                            if (d) feitas++;
                        }
                        if (d) continue;
                        if (cur == null && ini.compareTo(agora) <= 0 && agora.compareTo(fim) < 0) cur = b;
                        if (nxt == null && ini.compareTo(agora) > 0) nxt = b;
                    }
                }
                if (cur != null) {
                    label = "Agora";
                    titulo = cur.optString("t");
                    hora = "até " + cur.optString("f");
                } else if (nxt != null) {
                    label = "Próxima";
                    titulo = nxt.optString("t");
                    hora = nxt.optString("i");
                } else {
                    JSONArray amanhaLista = dias != null ? dias.optJSONArray(amanha) : null;
                    if (amanhaLista != null && amanhaLista.length() > 0) {
                        JSONObject b = amanhaLista.getJSONObject(0);
                        label = "Amanhã";
                        titulo = b.optString("t");
                        hora = b.optString("i");
                    } else {
                        label = "Hoje";
                        titulo = "Dia concluído";
                    }
                }
                int seq = o.optInt("seq", 0);
                String seqTxt = seq + (seq == 1 ? " dia seguido" : " dias seguidos");
                if (lista != null && tot > 0) {
                    int pct = Math.round(feitas * 100f / tot);
                    resumo = pct + "% hoje (" + feitas + "/" + tot + ")  ·  " + seqTxt;
                } else {
                    resumo = seqTxt;
                }
            }
        } catch (Exception e) {
            // mantém os textos padrão
        }
        v.setTextViewText(R.id.w_label, label);
        v.setTextViewText(R.id.w_titulo, titulo);
        v.setTextViewText(R.id.w_hora, hora);
        v.setTextViewText(R.id.w_resumo, resumo);
        Intent it = new Intent(ctx, MainActivity.class);
        it.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, it, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        v.setOnClickPendingIntent(R.id.w_root, pi);
        mgr.updateAppWidget(id, v);
    }
}
