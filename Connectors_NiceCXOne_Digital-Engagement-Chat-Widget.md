# Digital Engagement - Chat Widget

## Navigation
- [Digital-Grids](./Digital-Engagement-%2D-Chat-Widget/Digital-Grids)
- [Digital-Engagement-Grids](./Digital-Engagement-%2D-Chat-Widget/Digital-Engagement-Grids)
- [Legacy-Grids](./Digital-Engagement-%2D-Chat-Widget/Legacy-Grids)
- [APIs-Requests](./Digital-Engagement-%2D-Chat-Widget/APIs-Requests)

---

1. Click to Chat
[[/.attachments/image-5d9df5c1-a478-4964-842d-d60bc3b2d7b7.png|image.png]]

2.
[[/.attachments/image-09b96268-df4d-4f74-9543-739b78e93808.png|image.png]]

3. Copy script
[[/.attachments/image-f6c71bad-afe2-4482-bca6-4eafd817b6f5.png|image.png]]

4. Get to own HTM page and enjoy widget
[[/.attachments/image-54259f7e-78b2-4dd3-93a0-dbd37d42f091.png|image.png]]

```
<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>NiceCXone DFO Chat - Test Page</title>
  <!--
    Vloženo loader skript pro NiceCXone DFO chat.
    Pokud potřebuješ změnit tenant ID, uprav hodnotu v cxone('init', '1174');
    Tento soubor můžeš nahrát na svůj server a vložit do <head> sekce stránky.
  -->
<script>
    (function(n,u){
    window.CXoneDfo=n,
    window[n]=window[n]||function(){(window[n].q=window[n].q||[]).push(arguments)},window[n].u=u,
    e=document.createElement("script"),e.type="module",e.src=u+"?"+Math.round(Date.now()/1e3/3600),
    document.head.appendChild(e)
    })('cxone','https://web-modules-de-eu1.niceincontact.com/loader/1/loader.js');

    cxone('init', '1174');
    //cxone('chat', 'init', 1174, 'chat_2efbdcf2-503c-4c87-9300-9cbf9042730e');
    cxone('chat', 'init', 1174, 'chat_fa3e9017-f7fd-4746-bb8e-9df3ecf4f590');
</script>

</head>
<body>
  
    <h1>Testovací stránka pro NiceCXone DFO Chat</h1>
    <p class="notice">Widget se načte asynchronně přes loader. Otevři konzoli (F12) pro ladicí informace.</p>

    Widget by měl být zobrazen v pravem dolnim rohu.

</body>
</html>
```