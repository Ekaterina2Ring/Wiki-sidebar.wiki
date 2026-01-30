# Repository
https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/DWConnectors  

# Verify Diff pro testovani
https://github.com/VerifyTests/DiffEngine/blob/main/docs/tray.md  

# Cloud DW
https://lbc.greentiger.sk/  
user: admin  
heslo: ****  

ApiKey: wfjUeDdBK3XOGsMG/IvD63tMuW+ZnyLAEuvF9fnXYcl1DMIg2yFifmEfNP5MUw2B7vokJes/yE7Ii5FhIzqaKg==  

grafana: https://po-region.greentiger.sk/grafana  
user: admin  
heslo: zeptat se Moniky    

Start tenant: `Pipelines - Runs for Start tenant` (https://devops.2ring.com/2Ring/DW/_build?definitionId=166) , Tenant: `lbc`, Branch/Tag: [nezalezi na tom]  
-> (new cloud) [Pipelines - Runs for Start tenant](https://dev.azure.com/tworing/DW/_build?definitionId=51)  

Start cluster:  
ten sa kazde rano manualne zapina, zvycsajne to niekto z testerov zapne cca okolo 7:30 (kto tu prvy pride), tak treba pozriet pipeline start cloud resoures kedy sa spustila naposledy.  
ak to niekto uz spravil to znamena ze po cluster bezi, ak nie tak mozete to zapnut (`Pipelines - Runs for AUTO - start cloud resources`), a zapinate PO subscription  
https://devops.2ring.com/2Ring/DW/_build?definitionId=163 -> (new cloud) [Pipelines - Run](https://dev.azure.com/tworing/DW/_build/results)  
 
potom na prebuildovanie tenanta do inej story je tato pipeline `Pipelines - Runs for Deploy PO` kde pre tenant id si zvolite svojho tenanta lbc  
https://devops.2ring.com/2Ring/DW/_build?definitionId=259  ## Run connector in hybrid-mode
1. **Manifest**:  Vytvor 'cloud' manifest (`npm run manifest_cloud-remote`), zabal do zip-u a importni do DW  
1. **DW Configuration**: Vypln license, ApiKey a settingy konektoru v DW, vytvor si testovaci layouty v DW, zmen defaultni logovani z Warning na Debug  
1. **Run connector**:  
    - Ujisti se, ze mas adresar mounth-path-[connectorType] v adresari 'connector_host_cloud' a v appsettings.json stejne jmeno konektoru, jake je v DW (pokud ne spust task ve VS Code: _prepare_mounts_path_)  
    - VS Code -> Run and Debug -> [connectorType] - Cloud Remote  
    - VS 2022 -> Debug -> [connectorType]_Cloud_Remote  

Grafana:  
Explore -> choose namespace ->  choose pod -> Run Query (vpravo nahore)  

[[/.attachments/image-9909845c-ae86-4489-8f02-17e23d3378a0.png|Grafana Run Query Image]]

zatez  
V grafane si v explore tage musis vybrat data source prometheus  
a pridat si toto ako query  
container_memory_working_set_bytes{pod=~".*dw-connector-demo.*", namespace="dw-tenant-lbc"}  

[[/.attachments/image-fbe5667b-f7ab-459b-913a-bede2d3e5f46.png|image.png]]

---

[[/.attachments/image-379fbc1e-24a7-468f-9167-1a107be3f759.png|image.png]]



 