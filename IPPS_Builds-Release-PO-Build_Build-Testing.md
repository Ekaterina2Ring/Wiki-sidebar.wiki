[[_TOC_]]

# Podminky
- nainstalovan a nastaven TSP Driver
- nainstalovano a nastaveno IPPS 
  - Cucm options
  - sesynchronizovani uzivatele
  - vytvoren hlavni adresar s naimportovany kontakty z Cucm (Preferences -> Directories -> Contact Import from CUCM)

# Web
## Configuration
### Preferences -> Gateway -> CUCM Options
https://cucm14.2ring.cz:8443/axl/
adminAXL/xxx
updateLine
http://www.cisco.com/AXL/API/14.0
https://cucm14.2ring.cz:8443/realtimeservice/services/RisPort
adminCTI/xxx

[[/.attachments/obrazek-71842dcb-d286-4b31-9d86-0ce981771ad9.png|obrazek.png]]

## Services
Base Authorization
  - http://[server_address]/[ipps]/Ipps_WebAPI/Monitoring/GetStatus?dialogId=126
  - http://[server_address]/[ipps]/IPPS_Services/Directory.svc/Contacts

# TAPI Observer
1. Install from msi
2. Change IPPS address in TAPIConfiguration.xml
2. web: `Preferences` -> `TAPI Observer list` -> `Actions` -> check `CLID`
2. click `Save and got to Advanced`, change `ServiceProviderName` and `Submit`
3. Start Tapi Monitoring + Tapi Observer + Tapi Reporting

## Testing
1. Create call a control if working
[[/.attachments/obrazek-fe77165b-bfc0-46d1-b1f7-162b6c083de0.png|obrazek.png]]

# TAPI Monitoring
1. Install TapiMonitoring from msi, eventualne pridat dalsi Cisco TSP Instanci (musi zaroven bezet Reporting i Monitoring)
2. Change configuration.xml 
 <ServiceProviderName>CiscoTSP002.tsp</ServiceProviderName>
 <IPPSMonitoringServiceUrl>http://127.0.0.1/Ipps_766/Ipps_Services/CallMonitoring.svc</IPPSMonitoringServiceUrl>
3. Start service TAPI Monitoring
4. Start service TAPI Reporting

## Testing
1. nastavit sebe jako team leader (Suborditate Group)
[[/.attachments/obrazek-08426239-3893-4418-b7c9-fb68d25f5bec.png|obrazek.png]]
2. Vytvorit hovor
3. Spustit monitoring (Monitoring -> Current Calls), prihlasit se jako team leader, nikoliv jako admin
[[/.attachments/obrazek-e6a815eb-da1e-421b-88ee-cf1e6b23ab12.png|obrazek.png]]
4. Overit, ze se monitorovaci hovor navaze, nebo alespon v logach, ze se o to snazi

## Troubleshoots
### Problem
<IMG src="https://cdn.discordapp.com/attachments/472508437301821441/804695715896623175/unknown.png"/>

### Reseni
<IMG src="https://cdn.discordapp.com/attachments/472508437301821441/804697499700822036/unknown.png"/>

# TAPI Reporting
1. Install TAPIReporting from msi
2. Change configuration.xml
<WCFAddress>http://127.0.0.1/Ipps_766/Ipps_services/reporting.svc</WCFAddress>
<TSPProviders>CiscoTSP002.TSP</TSPProviders>
3. Start Service

## Testing
### Running calls (Monitoring -> Reports by Calls -> Current Calls)
spustit hovor a overit na webu, ze je videt
[[/.attachments/obrazek-960b65f2-993e-4230-b665-56eaab97fb5b.png|obrazek.png]]

### Historical calls (Monitoring -> Reports by Calls -> Historical Calls)
vytvorit testovaci hovory a overit, ze jsou zapsany v IPPS
admin:
[[/.attachments/obrazek-4ee38f0f-b787-4015-bc97-6fa8b57a1c84.png|obrazek.png]]
a jako uzivatel:
[[/.attachments/obrazek-ae283c1b-9523-4276-bfe1-5f1443b5bdb1.png|obrazek.png]]

## Troubleshoots
[[/.attachments/obrazek-02312667-5f6f-4749-926e-af3a859ab9c8.png|obrazek.png]]

install Microsoft Visual C++ 
https://support.microsoft.com/en-gb/help/2977003/the-latest-supported-visual-c-downloads
file vc_redist.x64.exe

# Desktop Client
1. stahnout a nainstalovat
2. spustit nastavit IPPS adresu a prihlasit se

## Testing
### Odchozi hovor
zkusit odchozi hovor a overit, ze funguje

### Prichozi hovor
prichozi hovor a overit, ze funguje

### Monitoring klientu
na webu overit, ze je prihlaseny klient videt (Monitoring -> Connected IPPS Clients)

# 2Ring PowerTool
1. nainstalovat .msi
2. spustit, nastavit IPPS url (napr. http://localhost/IPPS_766/IPPS ) a prihlasit se
## Testing
### Diagnostics
V diagnostics dialogu overit, ze probehlo prihlaseni k IPPS a je k dispozici linka pro volani
