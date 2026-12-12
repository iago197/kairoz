// Faz os botões "Feito", "Adiar" e "Não" das notificações funcionarem sem abrir o app:
// em vez de abrir a tela, eles mandam um aviso direto para o AcaoReceiver do Kairoz.
const fs = require("fs"), path = require("path");
const f = path.join(__dirname, "..", "node_modules/@capacitor/local-notifications/android/src/main/java/com/capacitorjs/plugins/localnotifications/LocalNotificationManager.java");
let s = fs.readFileSync(f, "utf8");
if (s.includes("AcaoReceiver")) { console.log("já aplicado"); process.exit(0); }
const old = `                PendingIntent actionPendingIntent = PendingIntent.getActivity(
                    context,
                    localNotification.getId() + notificationAction.getId().hashCode(),
                    actionIntent,
                    flags
                );`;
if (!s.includes(old)) { console.error("trecho do plugin não encontrado"); process.exit(1); }
s = s.replace(old, `                PendingIntent actionPendingIntent;
                String kzAcao = notificationAction.getId();
                if ("feito".equals(kzAcao) || "adiar".equals(kzAcao) || "nao".equals(kzAcao)) {
                    Intent kzIntent = new Intent();
                    kzIntent.setClassName(context.getPackageName(), context.getPackageName() + ".AcaoReceiver");
                    kzIntent.putExtra("nid", localNotification.getId());
                    kzIntent.putExtra("acao", kzAcao);
                    kzIntent.putExtra("src", localNotification.getSource());
                    actionPendingIntent = PendingIntent.getBroadcast(context, localNotification.getId() + kzAcao.hashCode(), kzIntent, flags);
                } else {
                    actionPendingIntent = PendingIntent.getActivity(
                        context,
                        localNotification.getId() + notificationAction.getId().hashCode(),
                        actionIntent,
                        flags
                    );
                }`);
fs.writeFileSync(f, s);
console.log("botões das notificações sem abrir o app: ok");
