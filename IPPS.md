### Wix Multiple Instance installations
https://sklyarenko.net/posts/revisited-multiple-instance-and-patches  

### Wix default dialogs
https://wixtoolset.org//documentation/manual/v3/wixui/dialog_reference/wixui_dialogs.html  

## Development environment on Thor
thoripps.2ring.cz  
192.168.254.207  
Administrator / r2A  
SQL je default instance    
Je tam pripraveny Chrome/Edge, VS Code, SSMS a TSP na nase CUCM (nenakofigurovany)  
taky je tam pripraveny certifikat ve stejnem nastaveni, co delame pro GA (pak si ho akorat musite dat do IIS). Samozrejme ho nemusite pouzit 🙂 
<IMG src="https://cdn.discordapp.com/attachments/472508437301821441/927886514879336448/unknown.png"/>

### Dev Settings (changes from GIT)
Web/web.config --> DbUserPassword -> r2A  
Web/Ipps_Services/web.config --> BaseURL -> https://thoripps.2ring.cz/2Ring/Ipps_Services/  

Open https port for TAPI Observer  

`
netsh http add sslcert ipport=0.0.0.0:8733 certhash=bfcfd900c40ff1a06ff071114ad10957a0985597 appid={8d6c1f37-abcd-44bf-960a-75e15f9a565c}
`
