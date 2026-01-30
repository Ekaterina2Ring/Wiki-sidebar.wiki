# Genesys Cloud


Kontaktni osoba k vyvoji: Timo  

Genesys Developer Site  
https://developer.genesys.cloud/devapps/  

Genesys Agent / User  
https://apps.mypurecloud.de/directory/#/search?entity=locations&query=&queryFacets=  

API Explorer - https://developer.genesys.cloud/devapps/api-explorer  
Postman Collections - https://developer.genesys.cloud/platform/api/postman  
Notifications topics -https://developer.genesys.cloud/notificationsalerts/notifications/available-topics  
API Limits - https://developer.genesys.cloud/organization/organization/limits#platform-api  

Kod:  
https://devops.2ring.com/2Ring/DW/_git/DWX?version=GB2410-dev&path=/projects/services/connectors/genesys  

Billing App:  
https://devops.2ring.com/2Ring/DW/_git/DWX?version=GB2410-dev&path=/projects/tools/Connectors/GenesysBilling  
Aplikuje algoritmus na vypocet licensi a posle do genesysu.  

Zdroj dat:  
Websockets  
REST API   

Adresar **AppFoundry** je aplikace do Genesysu, pres kterou si "konfiguruje" konektor zakaznik (na zaklade toho od nej dostaneme nastaveni do konektoru)  
Script **concat-manifest** spoji manifesty + vygeneruje depeneds KPI  

# Genesys Instance
Pilot Number: +421 2/330 570 30  
Email: `salesemail@2ring.mypurecloud.de`  

# Vyvoj
1. Git sparse-checkout from repo
```
dita@DLBPLCHOVAD:~/DWX$ git sparse-checkout list
projects/services/connectors/genesys
projects/shared/connectors-common
```
2. Copy simulator from connectors and rename to **simulator** 
```
DWX\projects\services\connectors\simulator
```
3. Create folder **connector** in simulator and add permissions (write)
3. Add to **genesys.csproj**
```
	<PropertyGroup>
		<TargetFramework>net6.0</TargetFramework>
		<ConnectorDirectory>$(ProjectDir)../simulator/connector</ConnectorDirectory>
	</PropertyGroup>


	<Target Name="PostBuild_Simulator" AfterTargets="PostBuildEvent">
		<Message Text="Executing target PostBuild_Simulator..." Importance="high"/>
		<!--<Exec Command="if [ -d &quot;$(ConnectorDirectory)&quot; ]; then rm -rf &quot;$(ConnectorDirectory)&quot;; fi" />-->
		<!--<Exec Command="mkdir -p &quot;$(ConnectorDirectory)/&quot;" />-->
		<Exec Command="cp -r &quot;$(TargetDir)&quot;* &quot;$(ConnectorDirectory)/&quot;" />
		<!-- Copy dll to Connector.dll-->
		<Exec Command="cp -r &quot;$(ConnectorDirectory)/TwoRing.DW.Services.Connectors.Genesys.dll&quot; &quot;$(ConnectorDirectory)/Connector.dll&quot;" />
	</Target>
```
5. Add to **launch.json**
```
{
			"name": "Genesys In Simulator (File)",
			"type": "coreclr",
			"request": "launch",
			"preLaunchTask": "buildGenesys",
			"program": "simulator\\ConnectorHost",
			"args": [
				"--simulator",
				"${workspaceFolder}/SimulatorSettings/simulator_settings.json"
			],
			"cwd": "${workspaceFolder}/..",
			"console": "integratedTerminal",
			"stopAtEntry": false,
			"env": {},
			"justMyCode": false,
			"suppressJITOptimizations": true,
			"enableStepFiltering": true
}
```
6. Build manifest and update all _initialValue_ in settings groups from number and boolean to string
```
dita@DLBPLCHOVAD:~/DWX/projects/services/connectors/genesys$ node concat-manifests.cjs
```

7. Add simulator settings folder and files
```
dita@DLBPLCHOVAD:~/DWX/projects/services/connectors/genesys$ nano SimulatorSettings/simulator_settings.json

{
	"connectorManifestPath": "../genesys/manifests/manifest.json",
	"calculation": {
		"mode": "file",
		"path": "../genesys/SimulatorSettings/simulator_calculations.json"
	}
}

dita@DLBPLCHOVAD:~/DWX/projects/services/connectors/genesys$ nano SimulatorSettings/simulator_calculations.json

{
    "GridCalculations": [
    {
        "gridCalculationFunctionName": "UserAttributes",
        "columns": [
           "UserId",
           "UserName",
           "Department",
           "Division",
           "Queues"
        ],
        "gridCalculationIntervalType": 0,
        "gridCalculationIntervalOffset": 0,
        "gridCalculationIntervalNumber": 0,
        "intervalType": 0,
        "calculationId": 1,
        "timeZoneId": "Central Europe Standard Time",
        "calculationRefreshInterval": 5,
        "firstDayOfWeek": "Sunday",
        "calculationParameters": {}
    }
    ],
    "KpiCalculations": [],
    "configuration": {
        "licenseFilters": [],
        "configurationHash": "92c03e07-d727-4a07-ba41-04e6aed0ab47",
        "timeZoneId": "UTC",
        "logLevel": 1,
        "settings": {
            "ApiHost": "https://api.mypurecloud.de",
            "ClientId": "d564ec99-6812-4913-99cd-e6e465abca96",
            "ClientSecret": "_xSK7gV2yacxyuT64Ra-hrJPEWXHbg1xzBGrtnmLfq0",
            "TokenCount": "3",
            "MaxQueryStringLength": "4096",
            "ThrottleLimit": "200",
            "JsonMaxDepthLimit": "256",
            "EnableObservationQueryInit": null,
            "ReconnectTimeout": "15",
            "ErrorReconnectTimeout": "15",
            "ParameterValuesRefreshInterval": "15",
            "MinimalRefreshInterval": "1",
            "MaxNumberOfParameterValuesCampaign": "100",
            "MaxNumberOfParameterValuesFlow": "100",
            "MaxNumberOfParameterValuesQueue": "100",
            "MaxNumberOfParameterValuesSystemPresence": "100",
            "MaxNumberOfParameterValuesUser": "100",
            "MaxNumberOfParameterValuesWrapUpCode": "100",
            "ScheduledCleanupTime": "02:00"
        }
    },
    "calculationVersionHash": "0"
}
```
8. Create folder for runtime data
```
dita@DLBPLCHOVAD:~$ mkdir connector-runtime-data
```
9. Set environment variable
```
dita@DLBPLCHOVAD:~/DWX$ export RUNTIME_DATA_PATH=/home/dita/connector-runtime-data/
```
9. Run Simulator from VS Code (re-open), Configuration: `Genesys In Simulator (File)` or from command line
`dita@DLBPLCHOVAD:~/DWX/projects/services/connectors/simulator$ ./ConnectorHost --simulator ../genesys/SimulatorSettings/simulator_settings.json`

