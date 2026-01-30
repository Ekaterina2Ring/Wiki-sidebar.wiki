# DW Connectors

Logy posilat do channelu 'LBC Security'
Posila se jak security-check, tak Legal Notices (jak pro self-hosted, tak pro cloud konektory)

Generuje se scriptem pro legal notices
```
PS C:\Projects\DWConnectors\Build\Common> npm run security-audit
```

LegalNotices jsou u konektoru (Build folder)
Security-check je v root folder-u (stejne jako dosud)

---

# OLD (History)

Logy posilat Monice ve formatu `snyk_test_dw_connector_{jmeno_konektoru}_{verze}_{datum}.log`, napr. snyk_test_dw_connector_ucce_870_9.12.2022.log

Snyk - snyk test {csproj_path} 
Dotnetlist - dotnet list {csproj_path} package --vulnerable --include-transitive

Ukazka prikazu na vygenoravni logu: 
```
C:\Projects\DWConnectors>snyk test Connectors\Ucce\Ucce.Service > snyk_test_dw_connector_ucce_870_9.12.2022.log
```

```
C:\Projects\DWConnectors>dotnet list Connectors\Ucce\Ucce.Service package --vulnerable --include-transitive > dotnetlist_test_dw_connector_ucce_870_10.10.2022.log
```
## AmazonConnect 
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 
  - 17.10.2023
  - 18.01.2024
- verze 9.1.1 - 22.04.2024
- verze 9.1.2 - 02.07.2024

Cloud versions
- verze 2310.2 - 22.04.2024
- verze 2310.3 - 02.07.2024
- verze 2410.0 - 09.10.2024
- verze 2410.4 - 16.01.2025
- verze 2410.5 - 22.04.2025
- verze 2505.0 - 22.04.2025
- verze 2505.1 - 17.07.2025
- verze 2508.0 - 21.08.2025

## Avaya (Obsolete)
- verze 9.0.0 - 14.06.2023

## Cucm -> 12.03.2025
- verze 8.8.0 - 25.01.2023
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023
- verze 9.1.1 - 18.01.2024
- verze 9.1.2 - 12.09.2024
- verze 9.2.0 -
  - 19.11.2024
  - 30.04.2025

## Finesse -> 09.04.2025
- verze 8.8.0 - 06.03.2023
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 
  - 25.07.2023
  - 18.01.2024
  - 24.07.2024
  - 09.10.2024
- verze 9.2.0 
  - 19.11.2024
  - 30.04.2025

## Five9 (Cloud)
- verze 8.8.2 - 19.05.2023
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 18.01.2024
- verze 2310.4 - 17.07.2024
- verze 2310.5 - 21.08.2024
- verze 2410.0 - 09.10.2024
- verze 2410.1 - 29.04.2025
- verze 2505.0 - 22.04.2025
- verze 2508.0 - 21.08.2025

## Five9v2 (Obsolete)
- verze 8.6.1 - 8.9.2022

## Genesys (Cloud)
- verze 2505.2 - 02.07.2025
- verze 2505.3 - 16.07.2025
- verze 2508.0 - 21.08.2025

## Nice CXOne (Cloud)
- verze 9.0.0 - 19.07.2023
- verze 9.1.0 - 18.01.2024
- verze 2410.0 - 09.10.2024
- verze 2410.2 - 29.04.2025
- verze 2505.0 - 22.04.2025
- verze 2508.0 - 21.08.2025

## Rest (On-Prem)
- verze 9.2.0 - 02.07.2025

## Rest (Cloud)
- verze 2505.0 - 02.07.2025
- verze 2508.0 - 21.08.2025

## Salesforce
- verze 2410.0 - 09.10.2024
- verze 2410.2 - 29.04.2025
- verze 2505.0 - 22.04.2025
- verze 2505.1 - 16.07.2025
- verze 2508.0 - 21.08.2025

## ServiceNow -> 09.04.2025
- verze 8.7.0 - 30.11.2022
- verze 8.8.0 - 21.12.2022
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 
  - 25.07.2023
  - 18.01.2024
- verze 9.1.1
  - 21.03.2024
- verze 9.1.2
  - 13.06.2024
  - 09.10.2024
- verze 9.2.0 - 19.11.2024
- verze 9.2.1 - 25.03.2025

### ServiceNow Cloud
- verze 2310.2
  - 21.03.2024
- verze 2310.3
  - 13.06.2024
- verze 2410.0
  - 09.10.2024
- verze 2410.2
  - 25.03.2025
- verze 2505.0 - 22.04.2025
- verze 2505.1 - 15.09.2025
- verze 2508.0 - 20.10.2025

## Sql 
- verze 8.7.0 - 10.10.2022
- verze 8.8.0 - 21.12.2022
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 
  - 25.07.2023
  - 18.01.2024
  - 24.07.2024 - Vulnerability
- verze 9.1.2 
  - 09.10.2024
- verze 9.2.0 
  - 19.11.2024 
  - 30.04.2025

## Ucce -> 12.03.2025
- verze 8.7.0 - 12.9.2022
- verze 8.8.0 - 15.12.2022
- verze 8.8.1 - 28.03.2023
- verze 8.8.2 - 02.05.2023
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023
- verze 9.1.1 - 18.01.2024
- verze 9.1.2 - 12.09.2024
- verze 9.2.0 
  - 19.11.2024
  - 30.04.2025

## Uccx 
- verze 8.8.0 - 15.12.2022
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023

## Uccx (SDK) -> 20.03.2025
- verze 9.1.1 - 11.01.2024
- verze 9.1.2 - 06.02.2024
- verze 9.1.3 - 20.09.2024
- verze 9.2.0 
  - 19.11.2024
  - 30.04.2025

## UccxCti -> 09.04.2025
- verze 9.1.0 
  - 11.09.2023
  - 18.01.2024
  - 24.07.2024
  - 09.10.2024
- verze 9.2.0 
  - 19.11.2024
  - 30.04.2025

## Unity
- verze 8.8.0 - 15.12.2022
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023

## Unity (SDK) -> 09.04.2025
- verze 9.1.1 - 24.01.2024
  - 24.07.2024
  - 09.10.2024
- verze 9.2.0 
  - 19.11.2024
  - 30.04.2025

## UpstreamWorks -> 12.03.2025
- verze 8.8.0 - 24.3.2023
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023
- verze 9.1.1 - 18.01.2024
- verze 9.1.2 - 12.09.2024
- verze 9.2.0 -
  - 19.11.2024
  - 30.04.2025

## Wxcc 2.0
### Connector
- verze 8.7.0 - 30.11.2022
- verze 8.8.0 - 21.12.2022
- verze 8.8.1 - 15.03.2023
- verze 8.8.2 - 10.05.2023
- verze 8.8.3 - 23.08.2023
- verze 8.8.4 - 25.09.2023
- verze 8.8.5 - 19.10.2023
- verze 8.8.6 - 07.11.2023

9.x versions
- verze 9.0.0 - 14.06.2023
- verze 9.1.0 - 25.07.2023
- verze 9.1.1 - 19.10.2023
- verze 9.1.2 - 12.01.2024
- verze 9.1.3 - 04.04.2024

Cloud versions
- verze 2310.2 - 04.04.2024
- verze 2310.4 - 30.05.2024
- verze 2310.4 - 10.07.2024 (transitivni zavislost s vulnerability)
- verze 2410.0 - 09.10.2024
- verze 2410.3 - 02.12.2024
- verze 2410.5 - 09.01.2025
- verze 2410.6 - 13.03.2025
- verze 2410.7 - 04.04.2025
- verze 2505.0 - 22.04.2025
- verze 2508.0 - 21.08.2025

### AuthTool
- verze 2.0.0 - 19.10.2022
- verze 2.0.1 
  - 15.03.2023
  - 11.09.2023
- verze 3.0.0 - 09.04.2024 
- verze 3.1.0 - 30.04.2025

### WebhookListener
- verze 1.1.1 
  - 30.11.2022
  - 09.05.2023
  - 28.11.2023
- verze 2.0.0
  - 04.04.2024
  - 09.10.2024
  - 30.04.2025