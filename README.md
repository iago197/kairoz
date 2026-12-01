# Kairoz

App de rotina para Android: rotina diária, visão semanal e mensal, metas, sequência, registros de peso e trades, notificações e backup.

## Instalar
Baixe a versão mais recente no celular Android:
**https://github.com/iago197/kairoz/releases/latest/download/Kairoz.apk**

Na primeira instalação, o Android pede para permitir "instalar apps de fontes desconhecidas" para o navegador ou gerenciador de arquivos. Atualizações instalam por cima, sem perder os dados.

## Como funciona o build
A cada envio para a branch `main`, o GitHub Actions monta o APK assinado e publica uma nova versão em *Releases*.
O app em si fica em `www/index.html`; o projeto Android é gerado com Capacitor.
