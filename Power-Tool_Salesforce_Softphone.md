# Softphone

## Navigation
- [Transformation-Rules](./Softphone/Transformation-Rules)

---

## Build
Run following commands from terminal in VS Code
- `npm install`
- **dev** - `npm run dev` or `npm run serve` runs local server with vue.js app
- **build** - `npm run build` creates package for deploy

## Deploy to Salesforce
1. Create My Domain - https://devinthecloud.wordpress.com/2015/11/03/lightning-components-require-my-domain/
1. Create Call Center - tutorial is here https://trailhead.salesforce.com/content/learn/modules/service_call/service_call_define or you can use demo call center tutorial for install is here https://developer.salesforce.com/wiki/lightning_open_cti
1. Build project
1. Create zip from content in `dist` folder
1. Go to Setup in Salesfolrce (top right corner, click on the gear)
1. Find Static Resources and upload the zip you created (remember the name of resource)
1. Open Developer Console (top right corner, click on the gear) and create Lightning Application and insert following code 
```
<aura:application >
	<lightning:container src="{!$Resource.your_name_of_resource + '/index.html'}"/>
</aura:application>
```
7. You can try to click preview and you should see the page
7. Go to Setup Service (top right corner, click on the gear) and find CTI Call Center
8. Open Call Center that you created before, find row `CTI Adapter URL` and insert `/c/name_of_the_lightning_app.app`
9. In Setup find App manager
10. Click New Lightning app and go throught the wizard
11. **!** In the 3rd step add Open CTI Softphone **!**
12. In the final step add Administrators
13. Thats it, now you should see your app in the App Launcher