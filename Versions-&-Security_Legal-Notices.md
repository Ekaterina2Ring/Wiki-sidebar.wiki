- [IPPS 7.6.7 Legal Notices](./IPPS-7.6.7-Legal-Notices)
- [PowerTool (MS-Dynamics) Legal Notices](./PowerTool-MS-Dynamics-LN)

--- 
# DW Connectors

# Guide
- v root folderu (DWConnectors) vznikl novy PS script `security-audit.ps`
- script se da pusti pres powershell nebo v package.json v build - common je novy script 

<img width="911" height="207" alt="image" src="https://github.com/user-attachments/assets/a943c6f0-1d00-4eae-9415-4caa84f8ec8a" />

- legal notices se generuji do build slozky daneho connectoru
```
→ Legal notices output: C:\Code\DWConnectors\Build\Sdk\AmazonConnect\LegalNotices
```
- vystupy security checku se generuji do root folderu jako do ted

```
→ Dotnet output: C:\Code\DWConnectors\dotnetlist_test_dw_connector_AmazonConnect_2508.0_2025-08-22.log
→ Snyk output: C:\Code\DWConnectors\snyk_test_dw_connector_AmazonConnect_2508.0_2025-08-22.log
```
<img width="2724" height="657" alt="image" src="https://github.com/user-attachments/assets/2c1c1518-4c8b-4078-a53e-e152a144e028" />

---

# Troubleshooting


## 1. Missing requirements
- pro legal notices pouzivame [Nuget License Utility](https://github.com/sensslen/nuget-license)
- tool je potreba pred prvnim spustenim nainstalovat: `dotnet tool install --global nuget-license`
- pouziva se i grunt -> `npm install -g grunt-cli`
- nezapomenout pustiti `npm install` v build slozkach jednotlivych connectoru

---

## 2. Packages with issues
<img width="2729" height="630" alt="image" src="https://github.com/user-attachments/assets/9c67853e-2db5-4ffa-be82-f1f09b2c882c" />

- prikaz neprosel kvuli validacni chybe
- zkopiruj command a pust znova rucne v PS
`nuget-license -i C:\Code\DWConnectors\ConnectorsSdk\Service\Wxcc\Wxcc.csproj -t -o JsonPretty 
-d C:\Code\DWConnectors\Build\Sdk\Wxcc\tmp\licenses -fo C:\Code\DWConnectors\Build\Sdk\Wxcc\tmp\licenses.json -ignore C:\Code\DWConnectors\Build\Sdk\Wxcc\tmp\ignorePackages.json -include-ignored`
- toto rika, kde hledat vystup `-fo C:\Code\DWConnectors\Build\Sdk\Wxcc\tmp\licenses.json`
- otevri vystup a najdi pro ktere package existuji validacni errory
<img width="1797" height="877" alt="image" src="https://github.com/user-attachments/assets/352a4f4a-c7d4-4ab9-b4b4-3979fce797ea" />

- tyto package je potreba rucne pridat do config souboru v `\DWConnectors\Build\Common\LegalNotices`

<img width="1723" height="398" alt="image" src="https://github.com/user-attachments/assets/36f7f98e-8640-472e-a431-82f865f1c89d" />

- licenseFile -> vytvor novy txt soubor v `\DWConnectors\Build\Common\LegalNotices\Licenses` jmeno podle nazvu package, a do tohoto souboru je potreba nakopirovat license, kterou najdes na webu
