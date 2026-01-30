# Magni

Contents
- [Web](#Web)
- [Installation](#Installation)

---
# Web

## DW
Web: https://magni.2ring.cz/DW_910/client/  
Zaloha DB: `\\odin\ISO\share\DW\Zaloha Magni`  

## Five9 Chat Widget
https://magni.2ring.cz/CustomPages/five9Chat.html  

## Uccx Chat Widget
https://magni.2ring.cz/CustomPages/chat125.html  

## TeamCity
Web: 
- http://localhost:8111/login.html
- https://magni.2ring.cz:8443/overview.html

Administrator name: dita  
Password: s3Yax3bwTqr5FDc  

# Backup
zaloha databazi - `\\odin\ISO\share\DW\Zaloha Magni`

# KeyPass 2
devPwd23SecretForOthers

---
# Installation
## Server
- Windows Server 2016 se 100 GB
- MS SQL 2016
- DW prerequisties (IIS, ...)

## Databaze
- Vytvorit uzivatele SqlBuild a DWApplication
- Obnovit testovaci databaze - Uccx, Ucce, sideA, sideB (kvuli testum)
- Spojit uzivatele `ALTER USER DWApplication WITH LOGIN = DWApplication;`  

## Team City
### Installation
- stahnout a nainstalovat posledni verzi
- nechat vychozi port (8111) 
- Vybrat: Run TeamCity Server under SYSTEM Account
- Vybrat: Run TeamCity Agent under SYSTEM Account

### Post install steps
- Spoustit v prohlizeci a importovat posledni backup (zip)  

- Install node
- Install git
- Install .NET SDK (posledni verzi pro konektory)
- Overit pluginy pro buildy (pokud je potreba, tak doinstalovat) - Node.js
  - https://github.com/jonnyzzz/TeamCity.Node  
  - https://www.wearecogworks.com/blog/using-teamcity-for-continuous-integration-with-nodejs-and-grunt/  
- [Deprecated] Nainstalovat Build Tools for Visual Studio 2022 (kvuli databozovemu projektu, nebo upravit build db projektu)  
- [Deprecated] Add tool Nuget.exe (Administration -> Integrations / Tools)  

- Configure (Clean/update) Builds: http://localhost:8111/admin/editProject.html?projectId=DashboardsWallboardsConnectors  

- set https (nastavil Jakub)  

Data Directory location on the TeamCity server machine:  C:\ProgramData\JetBrains\TeamCity  

<img width="689" height="516" alt="image" src="https://github.com/user-attachments/assets/d2111eae-a317-4048-939d-124386d9ca0f" />
<BR />

## Connectors Prepare
- Add Environment Variables
- [Deprecated] Zmigrovat tooly (SignTool, DecryptData, ...) na nejnovejsi dotnet
```
PS C:\Projects\DWConnectors\Tools\DecryptData> dotnet publish -f net6.0 -c Release
PS C:\Users\plchovad\Downloads\SignTool\SignTool> dotnet publish .\SignTool.csproj -f net6.0 /property:GenerateFullPaths=true
```

### Wxcc
- Install WHL  
```
Wxcc Webhooks Listener has been successfully installed.
------------------------------------------
Deployed application url:  https://magni.2ring.cz/wxcc_whl
Your secret key is: DjlfMkiNORwymSKTuVAP2aHCxo0I1hdtv6ZqGWXE8J49pcszLY5erFBUb37Qgn
```
- Ngrok  


### Uccx
- Set uccx odbc driver  




