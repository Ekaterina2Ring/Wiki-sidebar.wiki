[[/.attachments/Genesys%20Diagram.drawio-8c56bcdf-b0fa-4d7e-bfa5-3b2d93f4b1a5.png|Genesys Diagram.drawio.png]]

##CombinedSubscriptionsService:
Při startu zavolá InitializeSubscriptions(), který se napojí na NotificationChannelService pro vytvoření WebSocket spojení. Když dojde ke změně konfigurace, zavolá RefreshSubscriptions(), čímž se znovu přihlásí k topikům.  
Při příchodu nové notifikace OnSubscriptionUpdated(eventData) upraví subscriptions.  

Kontroluje stav spojení a spouští automatickou obnovu. Pokud WebSocket není připojen, zaloguje chybu, ale neprovede ruční reconnect, knihovna WebSocket.Client se pokouší o automatické připojení každých 15 sekund. Při změně konfigurace se všechny kanály a subscriptions smažou a znovu inicializují. Kanály se aktualizují novými subscriptions, kompatibilní se slučují a každý kanál se inicializuje s logováním, konfigurací a potřebnými eventy.  

##GenesysIterationService
Pravidelně ověřuje aktivní subscriptions pomocí ValidateActiveSubscriptions().Pokud zjistí problém, zavolá HandleSubscriptionFailure(topic), která vyvolá RetrySubscription(topic).Když se subscriptions neobnoví, zavolá ForceRefreshAllSubscriptions(), což se rovná úplnému restartu subscriptions.  

##GenesysNotificationService
Zpracuje notifikace přijaté přes WebSocket a zajišťuje aktualizaci Subscriptions.Při přijetí zprávy zavolá OnWebSocketMessageReceived(eventData), která ji předá do ParseNotification(eventData). Pokud jde o stav uživatele, zavolá HandleUserPresenceUpdate(eventData). Pokud jde o změnu v konverzaci, zavolá HandleConversationUpdate(eventData). Nakonec pošle zprávu do aplikace pomocí DispatchEvent(notificationType, payload).  

##NotificationChannelService
Při startu zavolá ConnectWebSocket(), čímž naváže spojení. Pokud dojde k chybě, zavolá HandleWebSocketError(error) a pokusí se o ReconnectWebSocket(). Při 401 Unauthorized provede RenewWebSocketConnection(), což vytvoří nový kanál. Každých 23 hodin zavolá ResubscribeAllTopics(), aby zabránil automatickému odhlášení.  
