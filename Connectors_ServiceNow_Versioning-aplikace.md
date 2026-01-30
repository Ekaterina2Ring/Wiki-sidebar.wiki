## Application Repository
Defacto jedinou možností je Application Repository. Obecně to funguje tak, Convert to Application Repository Mode Aplikaci "uzamkne" pro úpravy na této instanci. Zmizí možnost editovat v Studio. Smažou se sys_update_xml záznamy. Aplikace bude dostupná pro instalaci přes Application Repository. Obecně se doporučuje mít další produkční instanci. 
https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/applications/task/convert-custom-app-to-update-app-repo.html

Publish aplikace
https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/applications/task/t_PublishAppsToTheAppRepository.html

V All > System Applications > My Company Applications by poté měla být aplikace dostupná včetně možnosti verze. 
https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/applications/task/install-app-from-repo.html

## Update Sety
Update Sety v ServiceNow fungují jako jednosměrné změny – neumí automaticky revertovat nebo mazat změny. Změna verze aplikace v sys_app nemá přímý vliv na Update Sety. To, že naimportuješ Update Set s vyšší verzí (např. 1.0.5) a máš aplikaci přepnutou na starší (např. 1.0.3), nezaručuje, že se změny opravdu načtou. 

### Export Aplikace
Aplikace provádí verzování na pozadí, nezáleží jaká je verze v projektu. Jakmile je complete, verze se uzavře a při příštím exportu zvýší verzi. 

Vytvoření Update set:
System Update Sets → Local Update Sets → New
[[/.attachments/image-c37b918d-23ae-452b-b1ee-72a6febe95db.png|image.png]]
State -> Complete
Submit and Make Current
[[/.attachments/image-dd1cdd36-509b-48a1-9f71-decca1eca4e2.png|image.png]]
Exportuj jako XML.
[[/.attachments/image-82d1a777-3d75-47e6-99d8-f0902dfb3a7a.png|image.png]]

V jiné instanci naimportuj XML přes:
Retrieved Update Sets → Import Update Set from XML
[[/.attachments/image-76204353-90b7-4b73-9a82-879743c3b48f.png|image.png]]
Preview Update set
[[/.attachments/image-d70a4c14-1775-4633-84d0-1a288551d2ca.png|image.png]]
Commit Update Set
[[/.attachments/image-b577b444-1f1a-4343-a378-abdc65111375.png|image.png]]
Stav se změní na Commited
[[/.attachments/image-4dbcf2fb-6cb5-4134-898e-5f029dcb1563.png|image.png]]