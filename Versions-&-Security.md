
Contents
- [Image Versions](#image-versions)
- DW Connectors
  - [Cloud](#dw-connectors---cloud)
  - [Hybrid](#dw-connectors---hybrid)
  - [Self-hosted (SDK) - 9.2.0](#dw-connectors---self-hosted-sdk---920)
  - [Self-Hosted (Legacy) - 9.2.0](#dw-connectors---self-hosted-legacy---920)
  - [Other](#dw-connectors---other)
  - [Nevydane](#dw-connectors---nevydane)
- [Power Tool](#power-tool)
- [License Agreements pro instalatory](#license-agreements-pro-instalatory)

---


# Image Versions
## Init Dockerfile
tworinglab.azurecr.io/dw-connector-upgrade:2508.7 

## Connector Dockerfile
tworinglab.azurecr.io/build-connector:2508.2
tworinglab.azurecr.io/connector-host:2508.2

# DW Connectors - Cloud

| Type   |Connector | Version | Last Security Check | Next Security Check
|--|--|--|--|--|
| SDK    | AmazonConnect | 2508.4 | 09.01.2026 | cervenec 26
| SDK    | Five9         | 2508.1 |  14.11.2025 | kveten 26
| SDK    | Genesys Cloud | 2508.3 (RC) |  29.01.2026 | cervenec 26
| SDK    | NiceCXOne     | 2508.1 |  29.10.2025 | duben 26
| SDK    | Salesforce    | 2508.1 |  14.11.2025 | kveten 26
| SDK    | ServiceNow    | 2508.2 |  15.12.2025 | cerven 26
| SDK    | Sql           | 2508.1 |  14.11.2025 | kveten 26
| SDK    | Webservice    | 2508.2 |  13.01.2026 | cervenec 26
| SDK    | Wxcc 2.0      | 2508.5 |  03.12.2025 | kveten 26

Security check verze 2601.0 - 28.01.2026

# DW Connectors - Hybrid

| Type   |Connector | Version | Last Security Check | Next Security Check
|--|--|--|--|--|
| SDK    | Ucce          | 2508.0 (RC) |  13.11.2025 | kveten 26
| SDK    | Sql           | 2508.2 |  05.12.2025 | cerven 26
| SDK    | Webservice    | 2508.2 |  13.01.2026 | cervenec 26

# DW Connectors - Self-hosted (SDK) - 9.2.0

| Type   |Connector |  Version  | Last Security Check | Next Security Check
|--|--|--|--|--|
| SDK    | Finesse       | 9.2.0     | 21.10.2025  | duben 26
| SDK    | ServiceNow    | 9.2.2     | 15.12.2025  | cerven 26
| SDK    | Sql           | 9.2.2     | 05.12.2025  | cerven 26
| SDK    | Uccx          | 9.2.0     | 21.10.2025  | duben 26
| SDK    | UccxCti       | 9.2.0     | 21.10.2025  | duben 26
| SDK    | Unity         | 9.2.0     | 21.10.2025  | duben 26
| SDK    | Webservice    | 9.2.1     | 13.01.2026  | cervenec 26


# DW Connectors - Self-Hosted (Legacy) - 9.2.0

| Type   |Connector | Version | Last Security Check | Next Security Check
|--|--|--|--|--|
| Legacy | Cucm          | 9.2.0     | 21.10.2025  | duben 26
| Legacy | Ucce          | 9.2.0     | 21.10.2025  | duben 26
| Legacy | UpstreamWorks | 9.2.0     | 21.10.2025  | duben 26

# DW Connectors - Other
| Name | Version | Last Security Check|
|--|--|--|
| Wxcc AuthTool | 3.1.0 | 21.10.2025 |


# DW Connectors - Nevydane

| Type   |Connector | Win | Cloud | Hybrid |
|--|--|--|--|--|
| SDK    | ServiceNow 2.0 | :white_check_mark: | :white_check_mark:  | 
| SDK    | Ucce |  |  | :white_check_mark:
| SDK    | Zoom |  | :white_check_mark:  | 

# Power Tool

- v2.0.5 - 26.11.2025
- v2.0.4 - 18.07.2025 
- v2.0.2 - 10.04.2025
- v2.0.1 - 22.07.2024
- v2.0.0 - 24.01.2024

## Security check
```
PS C:\Projects\PowerTool\PowerTool> snyk test PowerToolClient > snyk_powerTool_v200_20240124.txt
PS C:\Projects\PowerTool\PowerTool> dotnet list PowerToolClient package --vulnerable --include-transitive > dotnetlist_powerTool_v200_20240124.txt
```

# License Agreements pro instalatory
mame nove license agreements, cili by se mely dostat do instalatoru jak noveho desktop klienta, tak IPPS

- www.2Ring.com/LicenseAgreement (povodna, ziadna zmena);
- www.2Ring.com/LicenseAgreementSolPlus (updated),
- www.2Ring.com/SubscriptionAgreement (komplet nova)

aktualni soubory s licenci pro instalatory:
`\\odin\ISO\share\Licenses`

