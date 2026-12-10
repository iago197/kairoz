package com.iagoanper.kairoz;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.SweepGradient;
import android.graphics.Typeface;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;
import org.json.JSONArray;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;

public class KairozWidget extends AppWidgetProvider {
    static final String PREFS = "KairozWidget";
    static final int ROXO = 0xFFD36BFF, TRILHA = 0xFF2A2340, VERDE = 0xFF3DFF9A, AMARELO = 0xFFFFD84D, ROSA = 0xFFFF5C8A, LARANJA = 0xFFFFB86B;

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) updateWidget(ctx, mgr, id);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context ctx, AppWidgetManager mgr, int id, Bundle opts) {
        updateWidget(ctx, mgr, id);
    }

    static int corPct(int pct, int lim) {
        if (pct < 0) return 0xFF6B6680;
        if (pct >= lim) return VERDE;
        if (pct >= 50) return AMARELO;
        return ROSA;
    }

    static Bitmap anel(int pct, int lim) {
        int s = 360;
        Bitmap bm = Bitmap.createBitmap(s, s, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bm);
        float sw = 34f, m = sw / 2 + 14;
        RectF r = new RectF(m, m, s - m, s - m);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(sw);
        p.setStrokeCap(Paint.Cap.ROUND);
        p.setColor(TRILHA);
        c.drawArc(r, 0, 360, false, p);
        if (pct > 0) {
            int cor = corPct(pct, lim);
            float ang = Math.max(4f, Math.min(360f, pct * 3.6f));
            SweepGradient g = new SweepGradient(s / 2f, s / 2f, new int[]{ROXO, cor, cor}, new float[]{0f, Math.min(0.99f, ang / 360f), 1f});
            Matrix mx = new Matrix();
            mx.setRotate(-90, s / 2f, s / 2f);
            g.setLocalMatrix(mx);
            p.setShader(g);
            p.setShadowLayer(12f, 0, 0, cor);
            c.drawArc(r, -90, ang, false, p);
            p.setShader(null);
            p.clearShadowLayer();
            if (pct >= 100) { // brilho extra quando o dia fecha
                p.setStrokeWidth(4f);
                p.setColor((cor & 0x00FFFFFF) | 0x66000000);
                RectF r2 = new RectF(m - sw / 2 - 6, m - sw / 2 - 6, s - m + sw / 2 + 6, s - m + sw / 2 + 6);
                c.drawArc(r2, 0, 360, false, p);
            }
        }
        return bm;
    }

    static Bitmap semana(JSONArray sem, int hoje, int lim) {
        int w = 700, h = 230;
        Bitmap bm = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(bm);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        String[] L = {"S", "T", "Q", "Q", "S", "S", "D"};
        float col = w / 7f, bw = 46f, top = 10f, base = 170f;
        p.setTextAlign(Paint.Align.CENTER);
        p.setTextSize(36f);
        for (int i = 0; i < 7; i++) {
            float cx = col * i + col / 2f;
            int v = sem != null ? sem.optInt(i, -1) : -1;
            p.setStyle(Paint.Style.FILL);
            p.setColor(0xFF221C33);
            c.drawRoundRect(new RectF(cx - bw / 2, top, cx + bw / 2, base), 23, 23, p);
            if (v > 0) {
                float hh = Math.max(bw, (base - top) * v / 100f);
                int cor = corPct(v, lim);
                p.setColor(cor);
                p.setShadowLayer(8f, 0, 0, cor);
                c.drawRoundRect(new RectF(cx - bw / 2, base - hh, cx + bw / 2, base), 23, 23, p);
                p.clearShadowLayer();
            }
            p.setTypeface(Typeface.create(Typeface.DEFAULT, i == hoje ? Typeface.BOLD : Typeface.NORMAL));
            p.setColor(i == hoje ? ROXO : 0xFF8E89A3);
            c.drawText(L[i], cx, h - 14, p);
        }
        return bm;
    }

    static void updateWidget(Context ctx, AppWidgetManager mgr, int id) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.kairoz_widget);
        Bundle o = mgr.getAppWidgetOptions(id);
        int wDp = o != null ? o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250) : 250;
        int hDp = o != null ? o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 110) : 110;
        if (wDp <= 0) wDp = 250;
        if (hDp <= 0) hDp = 110;
        boolean compacto = wDp < 200;
        boolean alto = !compacto && hDp >= 150;

        int pct = -1, feitas = 0, tot = 0, seq = 0, lim = 80, folga = 0, hoje = 0;
        boolean ok = false, temDados = false;
        JSONArray sem = null;
        try {
            String raw = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("data", null);
            if (raw != null) {
                JSONObject d = new JSONObject(raw);
                SimpleDateFormat df = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
                Calendar cal = Calendar.getInstance();
                String k = df.format(cal.getTime());
                lim = d.optInt("lim", 80);
                seq = d.optInt("seq", 0);
                sem = d.optJSONArray("sem");
                hoje = (cal.get(Calendar.DAY_OF_WEEK) + 5) % 7;
                if (k.equals(d.optString("k"))) {
                    temDados = true;
                    pct = d.optInt("pct", -1); feitas = d.optInt("feitas"); tot = d.optInt("tot");
                    ok = d.optBoolean("ok"); folga = d.optInt("folga");
                } else if (k.equals(d.optString("k2"))) { // virou o dia e o app ainda não abriu
                    temDados = true;
                    tot = d.optInt("tot2"); pct = tot > 0 ? 0 : -1;
                    if (hoje == 0) sem = null;
                }
            }
        } catch (Exception e) {
            // mantém o padrão
        }

        int cor = corPct(pct, lim);
        v.setImageViewBitmap(R.id.w_ring, anel(Math.max(pct, 0), lim));
        v.setTextViewText(R.id.w_pct, pct < 0 ? "–" : pct + "%");
        v.setTextColor(R.id.w_pct, pct < 0 ? Color.WHITE : (pct >= lim ? VERDE : Color.WHITE));
        int ringDp = compacto ? Math.min(wDp, hDp - 34) : Math.min(hDp - 24, (int) (wDp * 0.42f));
        float pctSp = Math.max(16f, Math.min(40f, ringDp * 0.24f));
        v.setTextViewTextSize(R.id.w_pct, TypedValue.COMPLEX_UNIT_SP, pctSp);
        v.setTextViewText(R.id.w_pctsub, tot > 0 ? feitas + "/" + tot : "hoje");
        v.setViewVisibility(R.id.w_pctsub, ringDp >= 70 ? View.VISIBLE : View.GONE);

        String flame = ok ? "🔥" : (folga > 0 ? "⏳" : "🔥");
        v.setTextViewText(R.id.w_seqmini, flame + " " + seq);
        v.setViewVisibility(R.id.w_seqmini, compacto ? View.VISIBLE : View.GONE);
        v.setViewVisibility(R.id.w_info, compacto ? View.GONE : View.VISIBLE);
        v.setTextViewText(R.id.w_flame, flame);
        v.setTextViewText(R.id.w_seq, String.valueOf(seq));
        v.setTextColor(R.id.w_seq, ok ? LARANJA : 0xFFE6A15C);
        v.setTextViewText(R.id.w_seqlbl, seq == 1 ? "dia\nseguido" : "dias\nseguidos");

        String status;
        if (!temDados) status = "Abra o Kairoz para atualizar";
        else if (tot == 0) status = "Dia livre · não quebra a sequência";
        else if (ok) status = pct >= 100 ? "Dia completo ✨" : "Hoje já conta ✓";
        else {
            int falta = Math.max(0, (int) Math.ceil(lim / 100.0 * tot - 1e-9) - feitas);
            status = "Faltam " + falta + (falta == 1 ? " para a meta" : " para a meta") + (folga == 2 ? " · último dia" : "");
        }
        v.setTextViewText(R.id.w_status, status);
        v.setTextColor(R.id.w_status, ok ? VERDE : (folga == 2 ? ROSA : 0xFFB8C2D4));
        v.setViewVisibility(R.id.w_head, hDp >= 95 ? View.VISIBLE : View.GONE);

        if (alto) {
            v.setImageViewBitmap(R.id.w_week, semana(sem, hoje, lim));
            v.setViewVisibility(R.id.w_week, View.VISIBLE);
        } else {
            v.setViewVisibility(R.id.w_week, View.GONE);
        }
        v.setContentDescription(R.id.w_root, "Kairoz: " + (pct < 0 ? "sem atividades" : pct + "% hoje") + ", " + seq + " dias seguidos");

        Intent it = new Intent(ctx, MainActivity.class);
        it.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, it, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        v.setOnClickPendingIntent(R.id.w_root, pi);
        mgr.updateAppWidget(id, v);
    }
}
