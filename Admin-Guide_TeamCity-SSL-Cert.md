UPDATED (05.12.2025)  

Ted je tam stejne obecne heslo co mame v lbc (jak na PFX, tak i na Keystore) – kazdy prikaz s keystore toto heslo pozaduje.  

1.  Vyexportuj soucasny HTTPS Cert (pouzity i na IIS Website) jako PFX s heslem (prikaz v kroku 5 ocekava jmeno souboru exportedPFX.pfx).  
2.  Pak jdi do slozky kde je keytool.exe: C:\TeamCity\jre\bin\ a nakopiruj sem vexportovany certifikat.  

3.  V CMD pust `keytool.exe -list -keystore C:\TeamCity\conf\.keystore2` pro vylistovani soucasneho certifikatu, ze ktereho potrebujes ziskat alias:  
<img width="936" height="168" alt="image" src="https://github.com/user-attachments/assets/e23df7f7-cf14-45cd-a005-d3edd805e02f" />
  
4.  Se ziskanym aliasem, pust nasledujici prikaz:  
    
`keytool.exe -delete -alias te-1c8b0c7f-c81c-4fbd-80d4-f170ebf8e998 -keystore C:\TeamCity\conf\.keystore2 -storetype PKCS12 `

Muzes overit ze je keystore prazdny novym pustenim prikazu z kroku 3.  

5.  Naimportuj novy certifikat timto prikazem: `keytool.exe -importkeystore -srckeystore C:\TeamCity\jre\bin\exportedPFX.pfx -srcstoretype pkcs12 -destkeystore C:\TeamCity\conf\.keystore2 -deststoretype pkcs12 `  
    

6.  Restartuj "TeamCity Server" Windows Service.  


---
OLD:

1) Vyexportuj soucasny HTTPS Cert z IIS jako PFX s heslem.  
2) Pak jdi do slozky `C:\TeamCity\jre\bin\` a pust  
`keytool.exe -importkeystore -srckeystore C:\TeamCity\jre\bin\exportedPFX.pfx -srcstoretype pkcs12 -destkeystore C:\TeamCity\conf\.keystore2 -deststoretype pkcs12`  
Ted je tam stejne obecne heslo co mame v lbc (jak na PFX, tak i na Keystore)  


Kdyz by se vytvarel novy Keystore nebo se menilo heslo, tak je potreba updatanout `Connector` sekci v `C:\TeamCity\conf\server.xml`:  
```
keystoreFile
keystorePass
```
Nasledovny restart TeamCity Server servisy asi nicemu neuskodi :-).  

Zdroj: https://paulstovell.com/teamcity-ssl-on-windows-with-redirect-from-http/  

Funguje na `TeamCity Version 2020.2.1 (build 85633)`  
