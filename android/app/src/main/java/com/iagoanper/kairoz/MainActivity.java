package com.iagoanper.kairoz;

import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Bundle;
import android.view.Window;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KairozWidgetPlugin.class);
        super.onCreate(savedInstanceState);
        // antes do app carregar: barras do Android no tom do tema do celular (o app ajusta depois, se o tema for fixo)
        try {
            boolean escuro = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
            Window w = getWindow();
            w.setNavigationBarColor(Color.parseColor(escuro ? "#0b0b10" : "#f7f6f2"));
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
            c.setAppearanceLightNavigationBars(!escuro);
            c.setAppearanceLightStatusBars(!escuro);
        } catch (Exception e) {
            // ignora
        }
    }
}
