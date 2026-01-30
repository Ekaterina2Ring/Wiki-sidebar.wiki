# Developer Environment


---

- Install [SFDX-CLI](https://developer.salesforce.com/tools/sfdxcli)
  - Download the installer
  - Run the installer
  - Click **Next**
  - Change the installation folder (if needed)
  - Click **Install**
  - Wait for the installation to finish
  - Click **Close**
- Install [ForceCode Extension](https://marketplace.visualstudio.com/items?itemName=JohnAaronNelson.ForceCode) for Visual Studio Code
- Open the **Command Palette** (CTRL + SHIFT + P)
- Run the **ForceCode: Create Project** command
- Navigate to the **SalesForce** folder in the repository
- Click **New Org**
- Select **Developer**
- Click **Yes**
- Login to **SalesForce** (browser page will popup)

# Create/Update distribution package
https://devops.2ring.com/2Ring/%21ProductBacklog-Blue/_wiki/wikis/%21ProductBacklog-Blue.wiki?wikiVersion=GBwikiMaster&pagePath=/Connectors%20Development&pageId=57&anchor=salesforce

# ForceCode
Source: https://marketplace.visualstudio.com/items?itemName=JohnAaronNelson.ForceCode

ForceCode Extension for Visual Studio Code is used to make the development process easier by executing SFXD-CLI commands for you.

## Build a Resource Bundle
Use it when you have made a change to one of the files in the SalesForce\src\resource-bundles folder (e.g. built the SoftPhone Vue application).

- Open the **ForceCode Menu**
[[/.attachments/image-257af4a2-dd97-4454-adde-4c020afd90dc.png|image.png]]
- Click **Build Resource Bundle** command
[[/.attachments/image-61b9f39d-a154-4003-b443-b1c14251f35a.png|image.png]]
- Select a **Resource Bundle** to build
[[/.attachments/image-f20bef89-72bd-4c87-9e12-3f5d7f4f9793.png|image.png]]

## Deploy a Package
Use it when you want to redeploy the whole SalesForce package (e.g. when checking out a different branch). 

- Open the **ForceCode Menu**
[[/.attachments/image-257af4a2-dd97-4454-adde-4c020afd90dc.png|image.png]]
- Click **Deploy Package** command
[[/.attachments/image-e404e19c-9a1d-47c9-8c32-8dcda6e2b206.png|image.png]]
- Click **Deploy from package.xml**
[[/.attachments/image-725b87cd-f33c-408e-a4ff-20a20ea5dd68.png|image.png]]
- Check permissions for other users - link **Enabled Visualforce Page Access** in **Profiles**
[[/.attachments/obrazek-a79f0afe-46cb-4482-9a7b-259faa694e36.png|obrazek.png]]

# Repository
Because we are using the ForceCode Extension for Visual Studio Code, the folder structure has to be quite specific.

```
|-- SalesForce
|   |-- components
|   |   |-- ...
|   |-- src
|   |   |-- callCenters
|   |   |   |-- TwoRingSFDCCallCenterClassic.callCenter
|   |   |   |-- TwoRingSFDCCallCenterLightning.callCenter
|   |   |-- pages
|   |   |   |-- TwoRing_SFDC_Softphone_Classic.page
|   |   |   |-- TwoRing_SFDC_Softphone_Classic.page-meta.xml
|   |   |   |-- TwoRing_SFDC_Softphone_Lightning.page
|   |   |   |-- TwoRing_SFDC_Softphone_Lightning.page-meta.xml
|   |   |-- resource-bundles
|   |   |   |-- TwoRing_SFDC_Resources.resource.application.x-zip
|   |   |   |   |-- ...
|   |   |-- staticresources
|   |   |   |-- TwoRing_SFDC_Resources.resource
|   |   |   |-- TwoRing_SFDC_Resources.resource-meta.xml
|   |   |-- destructiveChangesPre.xml
|   |   |-- package.xml
|   |-- .gitignore
```

### SalesForce
The folder, that houses everything, that will be deployed to SalesForce

### SalesForce\components
The folder, that houses all application projects, that will be deployed to SalesForce (e.g. SoftPhone Vue project)

### SalesForce\src
The folder, that houses every part of the package, that will be deployed to SalesForce

### SalesForce\src\callCenters
The folder, that houses all Call Center definition files. For more information visit: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_callcenter.htm

### SalesForce\src\pages
The folder, that houses all Visualforce Pages and their metadata files. For more information visit: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_pages.htm

### SalesForce\src\resource-bundles
The folder, that houses all Static Resources, that will be bundled into SalesForce\src\staticresources after running the Build a Resource Bundle ForceCode command. This is the folder, where the build of applications (from SalesForce\components) should be, so it can get bundled as a Static Resource. For more information visit: https://marketplace.visualstudio.com/items?itemName=JohnAaronNelson.ForceCode#bundle-and-deploy-static-resource

### SalesForce\src\staticresources
The folder, that houses all Static Resources and their metadata files. For more information visit: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_staticresource.htm

### SalesForce\src\destructiveChangesPre.xml
The definition file of Destructive Changes, that will be performed before the package is deployed, i.e. the list of what will be deleted from SalesForce before deploying the package. For more information visit: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_deleting_files.htm

### SalesForce\src\package.xml
The Package definition file, i.e. the list of what will be deployed to SalesForce. If it is not in the list, the ForceCode Extension will not deploy it. For more information visit: https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm
