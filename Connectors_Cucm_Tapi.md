informace k testovani TSP event

## Pozadavky pred spusteni

1. je treba mit plugin `CiscoTSPx64` s nasedujicimi konfiguracemi:
* CiscoTSP001.TSP (kvuli konektoru)
* CiscoTSP002.TSP (testovani "stareho" TapiReportingu)

2. spustit build c++ projektu
- Tools/TapiReporting/TAPIEventForwarder (staci build z Visual Studia)
- Tools/TapiBridge/TapiBridge.Wrapper (Visual Studio + Release build pomoci MSBuild)
```
MSBuild.exe .\TapiBridge.Wrapper.vcxproj /p:Configuration=Release /p:Platform=x64
```

3. nainstalovat Cucm konektor (9.2.x verze)
Tim se vytvori databaze do ktere se budou ukladat data jak z konektoru ([dbo].[tapi_...]) i z reportingu ([dbo].[reporting_...])

## Sber dat z TSP
1. **Cucm konektor** lze spustit z Visual Studia (jako ostatni konektory)
2. **TAPIReportingDW** - lze pouzit Visual Studio nebo cmd:
- provest build: `C:\Projects\DWConnectors\ConnectorsSdk\Tools\TapiReporting\TAPIReportingDW> dotnet build --configuration Release`
- spustit: ` C:\Projects\DWConnectors\ConnectorsSdk\Tools\TapiReporting\TAPIReportingDW\bin\Release\net8.0> .\TwoRing.IPPS.TAPIReporting.DW.exe`

# Poznamky
- connection string je (zatim) hard-coded
- tapi_HistoricalCall.OldState = [reporting_HistoryCall].Type = TR_CALL_STATE
- tapi_HistoricalCall.Owner: 1 = TR_OWNER_CALLER, 2 = TR_OWNER_CALLED, 0 = TR_OWNER_UNKNOWN
 
  
