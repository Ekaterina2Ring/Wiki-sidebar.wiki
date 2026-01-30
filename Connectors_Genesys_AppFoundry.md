# Genesys AppFoundry

## Package Build
Go to `~\DWConnectors\Tools\AppFoundry`  
Open `Package.json`  
Run `"build"`  

This will create a `dist` folder. Make a zip.  
Send it to Martin Bielik in Connector Development Teams channel.   

## VS Code Extensions

* ESLint
Marketplace: https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
License: https://marketplace.visualstudio.com/items/dbaeumer.vscode-eslint/license

* Vue
Marketplace: https://marketplace.visualstudio.com/items?itemName=Vue.volar
License: https://marketplace.visualstudio.com/items/Vue.volar/license

## Run

To run the app in dev mode:  
```
npm install && npm run dev
```


This will launch the app in the http://localhost:3000/    
[[/.attachments/image-0d06025a-f509-4aa4-a5bf-b411ec3facb0.png|image.png]]  


If you encounter the error as in here:  
[[/.attachments/image-e45e098a-9225-4831-8f18-815556e62234.png|image.png]]  
Check permissions. (Integrations > 2RingApps > View) should be selected:  
[[/.attachments/image-5a1e1278-0512-4acc-93ae-21c1cfd3c609.png|image.png]]  

The app is based on a script https://github.com/MyPureCloud/purecloud-premium-app/tree/master/docs/wizard/scripts (the script is in is in infrastructure folder)  

More about setting up the app: https://developer.genesys.cloud/appfoundry/#build-your-integration-with-genesys-cloud  

### App description
The main logic is a 4-step process installation of our app.
The project includes:
1. Config - The app loads configuration settings from config.ts, including API keys, environment details, and provisioning information.
2. Installation wizard steps:
2.1. Start: Checks product availability and initializes the environment.
2.2. DW Installation Check: Validates the Dashboards & Wallboards (DW) URL.
2.3. Genesys Installation: Provisions roles, OAuth clients, and app instances in Genesys Cloud.
2.4. Summary: Displays installation results and provides links to the DW admin and client interfaces.
3. Components - Interface implementation
4. Infrastructure: realization of API requests, copy of the Genesys script
5. libs - a folder for API models, host name configs
6. models - launches libs
7. use - helper


