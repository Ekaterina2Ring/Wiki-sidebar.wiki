[[_TOC_]]


Testovani konektoru na linuxu se Simulatorem (Fall24 verze)

Podporovane konektory:
- AmazonConnect
- Five9
- NiceCXone
- Salesforce
- ServiceNow
- Wxcc (funguje i s ngrok/WHL na windows, pokud je "dobre" nastavena sit)

# Opakovane spousteni
Vse je jiz nastaveno (viz dalsi kapitoly), pak staci

1. Pregenerovat manifest konektoru: 
`npm run manifest`
2. Spustit CalculationGenerator: 
`dita@DLBPLCHOVAD:~/DWConnectors/ConnectorsSdk/connector_host_dummy/CalculationGenerator$ dotnet run`
3. Spustit konektor v rezimu Simulatoru `VS Code -> Run and Debug -> ... Linux Simulator (Web) ...`

# Environment variables
Informace k testovacim instancim jsou ulozeny v environment variables. 
See [Environment Variables](/DW-Connectors-\(NEW\)/SDK-Connectors/Environment-Variables)

```
sudo nano /etc/profile.d/two-ring-env.sh 

/etc/profile.d/two-ring-env.sh 
-------------------------------

export TwoRing_KEY_PATH="/home/dita/settings/key.pem"
export TwoRing_Salesforce_ApiUrl="https://2ring-c-dev-ed.develop.my.salesforce.com/"
```
Pokud chybi a je nastaveno na Windows lze pretahnout:
1. Spustit script `Build/Sdk/Tools/EnvironmentVariables/ExportEnvironmentVariables.ps1` (Windows)
2. Zkopirovat odpovidajici konektory z `Build/Sdk/Tools/EnvironmentVariables/two-ring-env.sh` (Windows) do `/etc/profile.d/two-ring-env.sh` (Linux)
3. Reboot linuxu

# Calculation Generator
Aplikace na generovani konfigurace konektoru a kalkulaci pro vypocet.
Cesta v repository: `ConnctorsSdk/connector_host_dummy/CalculationGenerator`

## Https
Je potreba mit nainstalovany platny certifikat.
Pokud neni, vycitani konfigurace konektoru v Simulatoru selze.
Mozna reseni:

Import certificate 
1. Export certificate (from Windows) and save to etc/dev-cert/localhost.crt
2. Copy to /usr/local/share/ca-certificates/ `sudo cp etc/dev-cert/localhost.crt /usr/local/share/ca-certificates/`
3. Update certificates: ` sudo update-ca-certificates`
4. Test url `curl https://localhost:7191/api/simulator/calculations?connectorName=Five9

nebo 
https://github.com/dotnet/aspnetcore/issues/41503
nebo
https://learn.microsoft.com/en-us/aspnet/core/security/enforcing-ssl?view=aspnetcore-6.0&tabs=visual-studio%2Clinux-ubuntu#trust-the-aspnet-core-https-development-certificate-on-windows-and-macos

⬇️ _Magic co mi pomohl_ ⬇️
```
smazal jsem všechno z toho usr/local/share/ca-certificates
pak jsem pustil v tom etc/dev-cert 
> dotnet dev-certs https --clean
> dotnet dev-certs https --trust
pak 
> dotnet dev-certs https -ep https.pfx -p $CREDENTIAL_PLACEHOLDER$ --trust
s heslem 123456789
pak jsem pustil tohle
> openssl pkcs12 -in https.pfx -clcerts -nokeys -out https.crt
vzniklej crt jsem nakopíroval do usr/local/share/ca-certificates a do usr/local/share/ca-certificates/aspnet
a pak jsem dal 
> sudo update-ca-certificates
a pak to začalo fungovat
```

This worked first try (Jirka)
https://github.com/BorisWilhelms/create-dotnet-devcert?tab=readme-ov-file

## Generator - Connector Configuration
- vygenerovany manifest.json pro testovany konektor 
- environment variables (viz vyse)
- seznam dostupnych parametru je v manifestu: `CalculationGenerator/Manifest/[connectorName].json` (ulozeno v gitu)

## Run
1. Start application
```
dita@DLBPLCHOVAD:~/DWConnectors/ConnectorsSdk/connector_host_dummy/CalculationGenerator$ dotnet run
```
2. Set Connector Calculations
URL: `https://localhost:7191/`

Neni dulezite, jestli Windows povazuje certifikat za duveryhodny, dulezite je, ze jej za platny povazuje linux.

[[/.attachments/image-b9208473-3962-4d67-ac14-2df067360888.png|image.png]]

3. Test Simulator endpoint (on linux)
```
curl https://localhost:7191/api/simulator/calculations?connectorName=Five9
```
[[/.attachments/image-70e9cc6f-02c8-4c36-a241-8c21a221b68a.png|image.png]]

# Simulator
## Connector Configuration (ulozeno v gitu)
soubor: DWConnectors/ConnectorsSdk/Service/[connectorType]/.vscode/launch.json 
sekce: Linux Simulator (Web)

soubor: DWConnectors/ConnectorsSdk/Service/[connectorType]/Tests/simulator_settings_web.json
```
{
   "connectorManifestPath": "../Service/[connectorType]/Manifests/manifest.json",
   "calculation": {
      "mode": "web",
      "path": "https://localhost:7191/api/simulator/calculations?connectorName=[connectorType]"
   }
}
```

## Run from bash
`dita@DLBPLCHOVAD:~/DWConnectors/ConnectorsSdk/connector_host_simulator$ sh run_connector.sh`

Je treba zadat jmeno konektoru (AmazonConnect, Five9, ...)
Je treba potvrdit vygenerovani manifestu (nepovinne)
Je treba potvrdit build konektoru (nepovinne)

Spusti se konektor a presmeruje vystup do logu. Pokud se script ukonci, je chyba v logu, pokud ne, konektor bezi.

`CTRL + C` ukonci aplikaci.


## Run from Visual Studio Code
1. Otevrit workspace konektoru, napr. `connectorsSdk-Five9.code-workspace`
2. Run `[ConectorName} Linux Simulator (Web)` 

[[/.attachments/image-3f9ea507-7693-47c1-bfcc-4fe0ef5efaa6.png|image.png]]

## Troubeshooting
### Multiple .NET installations (nelze spustit aplikaci)
This is a common issue when there are multiple .NET installations or the environment variable DOTNET_ROOT is set incorrectly.
- Check your current DOTNET_ROOT:
 ```
echo $DOTNET_ROOT
```
- If it is set to dotnet, change it to dotnet:
``` 
export DOTNET_ROOT=/usr/share/dotnet
```
Try running your app again in the same terminal.
- If this works, you can make the change permanent by adding the export line to your _~/.bashrc_ or _~/.profile_ or _/etc/profile.d/two-ring-env.sh_ .




