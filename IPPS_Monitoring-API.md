[[_TOC_]]

# Pozadavky
- musi byt funkcni spojeni mezi `Web/Ipps_WebAPI` a `CallMonitoring` sluzbou
- musi byt spravne nakonfigurovany telefony a TSP uzivatel (TSP uzivatel musi mit opravneni na monitoring a na telefony, CSS pro monitoring na linkach, In-Bridge na talefonu, ...)

# HTTP/S API
- Vsechny dotazy vyzaduji Basic Authorization
- Pokud se autorizace nepovede, jako odpoved prijde 401 Unauthorized
- Uzivatel musi mit roli `Monitoring`

# Verze
## IPPS 7.6.6 / CallMonitoring 2.0.0
Podporovane metody:
- GetStatus
- StartWhisperCoaching
- StopWhisperCoaching
- EndWhisperCoaching

## IPPS 7.6.7 / CallMonitoring 2.1.0
Podporovane metody
- StartMonitoring
- StopMonitoring (nahradila metodu EndWhisperCoaching)
- GetStatus
- StartWhisperCoaching
- StopWhisperCoaching

# Monitoring API

## GET StartMonitoring
Pozadavek na start monitoringu. Pokud najdeme vicelinek pro extension, ci vice hovoru na lince, vratime chybovou hlasku. 

#### Parametry
- dialogID - unikatni klic k monitorovacimu scenari
- monitoringLine- extension, ze ktere se bude monitorovat
- monitoredLine- extension, ktera se bude monitorovat

#### HTTP Request Example
```
GET $"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/StartMonitoring?dialogId={dialog.DialogID}&monitoringLine={dialog.SupervisorNumber}&monitoredLine={dialog.AgentNumber}"
```

#### HTTP Response
- Status: OK, Content prazdny (vse probehlo v poradku)  
- Status: Unauthorized (nepodarilo se overit uzivatele)  
- Status: BadRequest (pokud chybi nektery z parametru)  
- Status: InternalServerError, chyba v systemu  

## GET StopMonitoring
Informace o konci dialogu. Neni nutne posilat, system si s tim poradi sam, ale bylo by to lepsi.
!!! Pozor: neukoncuje monitoring, pouze provadi "cisteni" informaci o monitoringu, protoze vime, ze skoncil.

#### Parametry
- dialogID - unikatni klic k monitorovacimu scenari

#### HTTP Request Example
```
GET $"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/StopMonitoring?dialogId={dialog.DialogID}"
```

#### HTTP Response
- Status: OK, Content prazdny (vse probehlo v poradku)  
- Status: Unauthorized (nepodarilo se overit uzivatele)  
- Status: BadRequest (pokud chybi nektery z parametru)  
- Status: InternalServerError, chyba v systemu  

## GET GetStatus
Zepta se, zda zname status monitorovaciho hovoru k dialogID klici. Pouze overuje, zda mame jiz vyhledany a zapamtovany hovor k dialogID. Pokud ne, tak hovor nevyhledava.

#### Parametry
- dialogID - unikatni klic k danem monitorovacimu scenari, kazdy monitorovai scenar (novy hovor) musi mit unikatni ID

#### HTTP Request Example
```
GET $"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/GetStatus?dialogId={dialog.DialogID}"
```

#### HTTP Response
- Status: OK, Content: JSON {"Status":"unknown|silent|whisper"}  
- Status: Unauthorized
- Status: BadRequest (pokud chybi parametr dialogID)
- Status: InternalServerError, chyba v systemu, napriklad. kdyz nebezi CallMonitoring

## GET StartWhisperCoaching
Pozadavek na nastaveni Whisper Coachingu. Pokud jeste 'nezname' monitorovaci hovor k dialogID, tak si jej vyhledame na zaklade linky supervisora a agenta.  
Predpoklada se, ze hovor mezi supervisorem a agentem je monitorovaci hovor, nemame jak tuto zkutecnost overit.

#### Parametry
- dialogID - unikatni klic k monitorovacimu scenari
- supervisorLine - extension supervisora
- agentLine - extension agenta

#### HTTP Request Example
```
$"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/StartWhisperCoaching?dialogId={dialog.DialogID}&supervisorLine={dialog.SupervisorNumber}&agentLine={dialog.AgentNumber}"
```

#### HTTP Response
- Status: OK, Content prazdny (vse probehlo v poradku)  
- Status: Unauthorized (nepodarilo se overit uzivatele)  
- Status: BadRequest (pokud chybi nektery z parametru)  
- Status: InternalServerError, chyba v systemu, napriklad. kdyz nebezi CallMonitoring  
- Status: OK, Content: JSON {"code":"5", "decription":"TSP does not respond in defined time for the update monitoring request."}  
  - code:  
    ERROR_WCF_NO = 0, (nedoslo k chybe, pozadavek probehl v poradku), prevede se na prvni variantu (OK, Content prazdny)  
    ERROR_WCF_INVALID_PARAM = 1, (obecna chyba pri vyjimce)  
    ERROR_WCF_INVALID_REQUEST = 4, (nastal problem v TAPI, napriklad linku nelze prepinat do whisper coachingu)  
    ERROR_WCF_TIMEOUT_REQUEST = 5, (nedostali jsem odpoved v definovanem case, pravdepodobne se nic nestalo)  
    ERROR_WCF_INVALID_SUPERVISOR = 9 (problem se supervisor linkou, nenasli jsme ji nebo nedokazeme identifikovat monitorovaci hovor)  

## GET StopWhisperCoaching
Pozadavak na nastaveni Silent Monitoringu. V tuto chvili uz bysme meli znat monitorovaci hovor k dialogID. Ale pokud ne, tak si ho vyhledame na zakladen linky supervisora a agenta.  
Predpoklada se, ze hovor mezi supervisorem a agentem je monitorovaci hovor, nemame jak tuto zkutecnost overit. 

#### Parametry
- dialogID - unikatni klic k monitorovacimu scenari
- supervisorLine - extension supervisora
- agentLine - extension agenta

#### HTTP Request Example
```
$"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/StopWhisperCoaching?dialogId={dialog.DialogID}&supervisorLine={dialog.SupervisorNumber}&agentLine={dialog.AgentNumber}"
```

#### HTTP Response
- Status: OK, Content prazdny (vse probehlo v poradku)  
- Status: Unauthorized (nepodarilo se overit uzivatele)  
- Status: BadRequest (pokud chybi nektery z parametru)  
- Status: InternalServerError, chyba v systemu, napriklad. kdyz nebezi CallMonitoring  
- Status: OK, Content: JSON {"code":"5", "decription":"TSP does not respond in defined time for the update monitoring request."}  
  - code:  
    ERROR_WCF_NO = 0, (nedoslo k chybe, pozadavek probehl v poradku), prevede se na prvni variantu (OK, Content prazdny)  
    ERROR_WCF_INVALID_PARAM = 1, (obecna chyba pri vyjimce)  
    ERROR_WCF_INVALID_REQUEST = 4, (nastal problem v TAPI, napriklad linku nelze prepinat do whisper coachingu)  
    ERROR_WCF_TIMEOUT_REQUEST = 5, (nedostali jsem odpoved v definovanem case, pravdepodobne se nic nestalo)  
    ERROR_WCF_INVALID_SUPERVISOR = 9 (problem se supervisor linkou, nenasli jsme ji nebo nedokazeme identifikovat monitorovaci hovor)  


## GET EndWhisperCoaching
Informace o konci monitoringu. Ukoncime evidenci monitorovaciho hovoru k dialogID. Neresi se, zda jej zname, ci ne.  
Nechodi nam informace o konci hovoru nebo ukonceni monitoringu, proto by tento pozadavaek mel 'klient' posilat.  
Pokud nedojde tento pozadavek, tak se po case ukonci evidence hovoru sama.

#### Parametry
- dialogID - unikatni klic k danem monitorovacimu scenari, kazdy monitorovai scenar (novy hovor) musi mit unikatni ID

#### HTTP Request Example
```
$"{ipps.IppsBaseUrl}/Ipps_WebAPI/Monitoring/EndWhisperCoaching?dialogId={dialog.DialogID}"
```

#### HTTP Response
- Status: OK, Content prazdny (vse probehlo v poradku)  
- Status: Unauthorized (nepodarilo se overit uzivatele)  
- Status: BadRequest (pokud chybi nektery z parametru)  
- Status: InternalServerError, chyba v systemu, napriklad. kdyz nebezi CallMonitoring  
	

