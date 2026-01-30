# CommonSdk

Common scripty pro vsechny SDK connectory

- Grunt - Grunt scripty, ktere se importuji do jednotlivych connector gruntfile.js (stejne jako bylo predtim)
- Scripts - Non-Grunt scripty, ktere se pouzivaji Grunt scriptech
- package.json - Nektere non-Grunt scripty vyzaduji node modules, ktere tu jsou definovane + je tu pripraveny `npm install`
- service_install.ps1 - Kopie install.ps1 z DW\services\connector_host, upravena tak, aby se dala pustit s parametrama
- service_uninstall.ps1 - Kopie uninstall.ps1 z DW\services\connector_host, upravena tak, aby se dala pustit s parametrama

Note: Pokud mate napad, jak vlozit parametry do tech PS scriptu, aniz by se museli upravovat, tak by to bylo nice

## Scripts

- dw-api.js - Funkce pro volani DW api (vytazeni tokenu, uploadnuti manifestu, atd.). Je to kopie toho, co pouzivaji slovaci pro build WebEx connectoru s minimalnima upravama
- utils.js - Funkce ktere pripravi variables pro naplneni grunt.config v jednotlivych connector gruntfile.js

## Build Flow

- **package_create**
  - **clean:output** - Smaze Output folder
  - **clean:build** - Smaze build slozky (/bin a /obj)
  - **exec:dotnet_publish** - Zbuildi project
  - **copy:manifest** - Zkopiruje manifest.json do /bin/Release/netcoreapp3.1/win-x64/publish
  - **zip:connector_package** - Zipne soubory v /bin/Release/netcoreapp3.1/win-x64/publish a vysledek prekopiruje do Output folderu
  - **copy:release_notes** - Zkopiruje ReleaseNotes.txt do Output folderu
  - **string-replace:release_date** - Nahradi placeholder v ReleaseNotes.txt
- **dw_initialize**
  - **api_key_update**
    - **exec:api_key_encrypt** - Encryptne API key (key je staticky a pro vsechny connectory stejny)
    - **replace_json:api_key_update** - Updatene DW/services/connector_host/appsettings.json encryptovanym API key
  - **exec:client_secret_encrypt** - Encryptne 'TwoRing123-' a vysledek pouzije pro connector_deployment clienta, ktery se vlozi do DW/settings/security_settings.json (je potreba pro DW API requesty)
  - **exec:iisreset** - Restartuje IIS (DW nebo IIS cachuje json configy)
  - **clean:service_scripts** - Smaze service_install.ps1 a service_uninstall.ps1 z DW/services/connector_host
  - **copy:service_scripts** - Zkopiruje service_install.ps1 a service_uninstall.ps1 do DW/services/connector_host
  - **copy:appsettings** - Zkopiruje appsettings.json z DW/services/connector_host do ConnectorsSdk/connector_host
- **service_uninstall**
  - **exec:service_uninstall** - Pusti service_uninstall.ps1 na uninstall connector service
- **package_undeploy**
  - **exec:connector_remove** - Pusti [connector].[DeleteConnector] na DW databazi za ucelem smazani connectoru z DB
  - **clean:connector_service** - Smaze connectorovou slozku z DW/services/connector_host
- **package_deploy**
  - **getToken()** - Zavola DW API a ziska token pro nasledne requesty
  - **uploadManifest()** - Zavola DW API a nahraje connector package (zazipovany connector dll s manifestem)
  - **insertApiKeyAndTimezone()** - Zavola DW API a vlozi API key (stejny jako se pouziva v exec:api_key_encrypt) a timezonu
- **api_key_update** - stejne jako v dw_initilize... asi tu nemusi byt
  - **exec:api_key_encrypt**
  - **replace_json:api_key_update**
- **service_install**
  - **exec:service_install** - Pusti service_install.ps1 na install connector service
  - **exec:service_config** - Nastavi connector service, aby mela manual startup
- **wait:10** - Pocka 10 sekund
- **exec:service_stop** - Zastavi connector service (service se startuje automaticky po instalu)

Note: Hodnoty v DW/settings/security_settings.json a DW/services/connector_host/appsettings.json jsou cryptovane jinym RsaContainerem a AES klicem