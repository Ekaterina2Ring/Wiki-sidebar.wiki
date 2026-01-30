# Release - Windows (on-prem) connectors
1. Create release branch and check version + RN + LN, branch example: `release\release_candidate_uccx_v9.2.0`  
2. Do security check and send to Monika  
2. Before creating the package, make sure you have generated LegalNotices: `PS C:\Projects\DWConnectors\Build\Common> npm run  security-audit`  
3. Run on terminal `npm run createInstallationPackage`  
4. Add snapshots to project and repository (for connectors with database)  
4. Create TAG  
4. Copy package to 'cortana' (`\\sba2rfs01\Distributions_ReleaseCandidates\DW\...`)  
5. Send message to testers  
6. After testing send message to Monika to release connector  
6. After testing merge release branch (with snapshots) to master branche  


# Release (valid from 16.06.2025) - Cloud connectors

- vytvorime TAG pro rc, ve formatu `[connectorTypeCaseSensitive]_Connector_Linux_rc`  
- overit, ze build prosel: https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_build  
- dame vedet testerum + do Connector Development, ze je verze k testovani a je odtagovana  
- najdou se bugy -> opravit + predelat TAG  
- na konci nam, nekdo da vedet, ze je to OK, ale my uz nic nedelame, je to jen pro nasi informaci  

> **[NOTE]**
> Na vytvoreni tagu zareaguje Build Connector Image [pipeline](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_build?definitionId=349), která zbuildi a pushne příslušný connector image do QA ACR. 
> Je potřeba dávat pozor je, že typ connectoru je case sensitive v tagu. Je potřeba zadat jméno tak, jak jsou složky ve filesystemu. Napr `NiceCXone_Connector_Linux_rc`. Jinak pipeline spadne
> Tag musi koncit 'connector_linux_rc' (verze je v manifestu, resp. v projektu)


# Install certificate for nuget server https://nuget-registry.2ring.lab/ on linux
Certificate is in location (16.06.2025):
- `\\odin\ISO\share\DW\Certificate\SoitronCA.crt`
- `\\sba2rfs01.soitron.as\Share\Certificates\SoitronCA.crt`

Import in Windows (PowerShell)
```
Import-Certificate -FilePath "C:\path\to\root.cer" -CertStoreLocation "Cert:\LocalMachine\Root"
```

Copy file to wsl2/ubuntu and run commands:
```
sudo apt install ca-certificates
cp SoitronCA.crt /usr/local/share/ca-certificates/
sudo update-ca-certificates
```
# Local docker image build
Lokálně jde image connectoru zbuildit napr. pomocí příkazu
`cd /DWConnectors`
`docker buildx build -t dw-connector-five9:2505.0 -f Build/Sdk/Five9/Docker/dw-connector-five9.dockerfile .`

# Useful links
- TwoRing.DW.Shared.Connectors.Common nuget package: https://nuget-registry.2ring.lab/
- Create dev environment docs: http://docs.2ring.lab/docs/dw-cloud-dev/dev-2505/docs/deployment/create_dev_environment.html

---
# Cloud (linux) DW:
IP: 192.168.254.25  
Hostname: devdw.2ring.cz  
Login: administrator  
nase obvykly heslo  

| Note: predpripraveny linux pro cloudove DW  



