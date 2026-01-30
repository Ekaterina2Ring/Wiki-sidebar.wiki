# Release - Windows (on-prem) connectors
1. Create release branch and check version + RN + LN, branch example: `release\release_candidate_uccx_v9.2.0`
2. Do security check and send to Monika
3. Run on terminal `npm run createInstallationPackage`
4. Add snapshots to project and repository (for connectors with database)
4. Create TAG
4. Copy package to 'cortana' (`\\sba2rfs01\Distributions_ReleaseCandidates\DW\...`)
5. Send message to testers
6. After testing send message to Monika to release connector
6. After testing merge release branch (with snapshots) to master branche

# Known Issues

## PowerShell Scripts
- Install.ps1 nekontroluje, zda zadany connector user jiz existuje a pokazde generuje heslo, coz zpusobi to, ze pokud user existuje, tak se vygenerovane heslo pouzije pro install service, kde se checkuje connection, ktera se nepovede, protoze je spatne heslo.
- Install.ps1 vyhodi exception pri instalaci service, pokud se zada spatne cesta k DW, coz zpusobi to, ze se script ukonci a nezobrazi se nove vygenerovane heslo pro connector usera