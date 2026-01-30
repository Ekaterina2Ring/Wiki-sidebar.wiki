# Application
## 7.6.6 changes
- novy ProductCode ve verzi 7.6.6 (neupujde upgrade), ale lze nainstalovat paralelne se starymi verzemi IPPS  
- Nove nelze vybrat Features (PhoneLock, Messaging, ...), ale pouze lokaci, vse se bude instalovat automaticky.  
- Nove je Virtual Directory Name nikoliv jako prefix aplikaci, ale jako slozka v IIS  

## Omezeni
- nelze instalovat primo do `Default Web Site` (jak to bylo drive)  
- nezle mit vnorene adresare (napr. 2Ring/Ipps/...)  
- nelze menit prefix web aplikaci (IPPS, IPPS_Addons, IPPS_CallHistory, ...) protoze parametr pro tento nazev se pouzil jako parametr pro nazev IIS adresare  
- od verze 7.6.6 lze mit pouze 3 soucasne instance, instalace dalsich instanci se musi spoustet z comand line prikazem:  
`msiexec /i Application_v7.6.6.msi MSINEWINSTANCE=1 TRANSFORMS=":I01"`  
nebo  
`msiexec /i Application_v7.6.6.msi MSINEWINSTANCE=1 TRANSFORMS=":I02"`  
- pri odinstalaci se nesmaze IIS web adresar, to je potreba udelat rucne:  
[[/.attachments/obrazek-5798032a-b578-47ec-ab06-1f127e419638.png|obrazek.png]]

# Other services

## Instalace
Pro instalaci pomoci unified installeru ho stačí spustit a ostatni sluzby se nainstaluji do vybrane cesty vedle Ipps.  
**Pozor!** Pokud už je tato služba nainstalována, dojde k přepsání v services ve windows, tzn. služba bude používat novou cestu.  

Pokud se instaluje primo pomoci msi souboru, tak pro **instalaci dalsi instance** je potřeba pouzit nasledujici prikaz  

`msiexec /i [INSTALLATION_FILE].msi INSTALLFOLDER="[PATH]" SERVICENAME="[NAME]" MSINEWINSTANCE=1 TRANSFORMS=":I01"`  
`msiexec /i [INSTALLATION_FILE].msi INSTALLFOLDER="[PATH]" SERVICENAME="[NAME]" MSINEWINSTANCE=1 TRANSFORMS=":I02"`  

`PATH = cesta kam ma byt nainstalovano`  
`NAME = jmeno service`  

**Pozor!** Po instalaci dalších instancí, je nutné správně nastavit configurační soubory na správnou instanci ipps.  

## Odinstalace
Pro odinstalaci jednotlivych instanci se postupuje nasledovne  
### Call Monitoring
- instance \#1/defaultni  
  - staci pouzit uninstall v programech  
- instance \#2  
`msiexec /x {4a9ecc06-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`  
- instance \#3  
`msiexec /x {94409b62-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`  

### Scheduler
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc07-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b63-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

### TAPI Observer
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc08-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b64-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

### TAPI Reporting
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc09-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b65-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

### CTI Bridge
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc10-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b66-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

### TAPI ExchangeMBSObserver
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc11-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b67-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

### Streaming server
- instance \#1/defaultni
  - staci pouzit uninstall v programech
- instance \#2
`msiexec /x {4a9ecc12-f855-461e-b5fd-049abf253b4f} SERVICENAME="[NAME]"`
- instance \#3
`msiexec /x {94409b68-4678-44ea-bf95-cd9757ba8f95} SERVICENAME="[NAME]"`

`NAME = jmeno service`
