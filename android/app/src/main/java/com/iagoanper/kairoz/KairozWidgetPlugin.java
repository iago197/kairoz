package com.iagoanper.kairoz;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.view.Window;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "KairozWidget")
public class KairozWidgetPlugin extends Plugin {
    static KairozWidgetPlugin instancia = null;

    @Override
    public void load() {
        instancia = this;
    }

    /** Avisa o app aberto que chegou uma marcação feita pela notificação. */
    static void avisarApp() {
        KairozWidgetPlugin p = instancia;
        if (p != null) {
            try { p.notifyListeners("acao", new JSObject()); } catch (Exception e) { /* app fechado */ }
        }
    }

    @PluginMethod
    public void refresh(PluginCall call) {
        Context ctx = getContext();
        String data = call.getString("data");
        if (data != null) {
            ctx.getSharedPreferences(KairozWidget.PREFS, Context.MODE_PRIVATE).edit().putString("data", data).apply();
        }
        KairozWidget.atualizarTodos(ctx);
        call.resolve();
    }

    /** Barra de navegação do Android (home, voltar, apps): ícones escuros no tema claro e claros no escuro. */
    @PluginMethod
    public void barraNavegacao(PluginCall call) {
        final boolean escuro = Boolean.TRUE.equals(call.getBoolean("escuro", false));
        final String cor = call.getString("cor", escuro ? "#0b0b10" : "#f7f6f2");
        getActivity().runOnUiThread(() -> {
            try {
                Window w = getActivity().getWindow();
                w.setNavigationBarColor(Color.parseColor(cor));
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
                c.setAppearanceLightNavigationBars(!escuro);
                c.setAppearanceLightStatusBars(!escuro);
            } catch (Exception e) {
                // ignora
            }
            call.resolve();
        });
    }

    /** Entrega (e limpa) as marcações feitas pelos botões das notificações com o app fechado. */
    @PluginMethod
    public void pendentes(PluginCall call) {
        SharedPreferences sp = getContext().getSharedPreferences(AcaoReceiver.PREFS, Context.MODE_PRIVATE);
        String fila;
        synchronized (KairozWidgetPlugin.class) {
            fila = sp.getString("fila", "[]");
            sp.edit().putString("fila", "[]").commit();
        }
        JSObject r = new JSObject();
        r.put("fila", fila);
        call.resolve(r);
    }
}
