package com.iagoanper.kairoz;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "KairozWidget")
public class KairozWidgetPlugin extends Plugin {
    @PluginMethod
    public void refresh(PluginCall call) {
        Context ctx = getContext();
        String data = call.getString("data");
        if (data != null) {
            ctx.getSharedPreferences(KairozWidget.PREFS, Context.MODE_PRIVATE).edit().putString("data", data).apply();
        }
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, KairozWidget.class));
        for (int id : ids) {
            KairozWidget.updateWidget(ctx, mgr, id);
        }
        call.resolve();
    }
}
