# Lab

AXL Testing user  
username: `testAXL`  
pwd: `test4Devs`  

CTI Testing user  
username: `testCTI`  
pwd: `test4Devs`  

---

# PerfMon API  

https://developer.cisco.com/docs/sxml/#!perfmon-api-reference/perfmoncollectcounterdata  

For Cisco Hunt Pilots (PerfMon) statistics to be available, hunt pilots have to have Queueing enabled in the CUCM configuration.  

Cisco Hunt Pilots statistics:  
<img width="873" height="444" alt="image" src="https://github.com/user-attachments/assets/3af845f6-1f80-4d8f-a365-c367fafe29f9" />

CUCM configuration:  
<img width="908" height="980" alt="image" src="https://github.com/user-attachments/assets/8844d116-7be0-46fc-b2ea-a82912f1a967" />

# Tapi Reporting (Ipps)

Dev Guide: [Cisco Unified TAPI Developers Guide for Cisco Unified Communications Manager, Release 15 and SUs](https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/tapi_dev/15/cucm_b_tapi-dev-guide-15.pdf)

Tapi.h - [lineGetAddressCaps function (tapi.h) - Win32 apps | Microsoft Learn](https://learn.microsoft.com/en-us/windows/win32/api/tapi/nf-tapi-linegetaddresscaps)

Project je v repository `Ipps`, branch `dw_connector`

## Project pro DW connector
1. Vytahnout repository `Ipps/dw_connector` do adresare vedle`DWConnectors`

Note: Vytazeni pouze potrebnycn adresaru [Git sparse-checkout](/Dev-Guide/GIT/Git-sparse%2Dcheckout)

## Security check
1. otevrit ve visual studiu sln `TAPIReportingService` (Cisco/TAPIReporting) a provest `build` projektu   
 TAPIReportingLogic  
 TAPIReportingDW (Optional)  
1. Provest konktrolu knihoven (snyk, dotnet), napr. pomoci `security_test_cucm_tapiReporting.bat` v repo `DWConnectors`

## Nove dll
1. Udelat `Release` build na projektu: **dotnet build -c Release**

```
PS C:\Projects\Ipps\Cisco\TAPIReporting\TAPIReportingLogic> dotnet build -c Release  
  Determining projects to restore...  
  All projects are up-to-date for restore.  
  TAPIReportingLogic -> C:\Projects\Ipps\Cisco\TAPIReporting\TAPIReportingLogic\bin\Release\net8\TwoRing.IPPS.TAPIReporting.Logic.dll  

Build succeeded.
    0 Warning(s)  
    0 Error(s)  

Time Elapsed 00:00:02.55
```
1. Zkopirovat dll do DWConnectors
```
"Ipps\Cisco\TAPIReporting\TAPIReportingLogic\bin\Release\net8\TwoRing.IPPS.TAPIReporting.Logic.dll" 
-> "DWConnectors\Lib\TAPIReporting"
```
1. Otestovat funkcnost Cucm konektoru

## Pull Requests
1. Nahrat zmeny do `DWConnectors` branche a vytvorit PR  
1. Nahrat zmeny do `Ipps` branche a vytvorit PR  
   
  
