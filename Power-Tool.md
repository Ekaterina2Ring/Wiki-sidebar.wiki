2Ring PowerTool was renamed to IPPS Softpone Client (on January 2022)  
Created new PowerTool without IPPS and connection to CRM.

repository: https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/PowerTool/branches  
docs: https://docs.2ring.cloud/dw/powertool/2.0/2.0.2/index.html  

# PowerTool

# Security Check
```
C:\Projects\PowerTool> dotnet list PowerToolClient.sln package --vulnerable --include-transitive > dotnetlist_test_powerTool_[version].[date].log
C:\Projects\PowerTool> snyk test PowerTool --all-projects > snyk_test_powerTool_[version]_[date].log
```

## Build (for Release Candidate) - v2.0.3+
1. Make sure you have SafeNet Authentication Client installed (`\\odin\ISO\software\SAC 10.9 R1 GA\Msi\x64`)
1. Plug-in USB Token with the code signing certificate on it
1. Get required branch
1. Rebuild/build all solution with `Release` configuration
   Pro Tonika: (powershell: `C:\Code\PowerTool> dotnet build C:\Code\PowerTool\PowerToolClient.sln -c Release`)
   Pro Jirika: `dotnet build C:\Code\2Ring\PowerTool\PowerToolClient.sln -c Release`
   Pro Ditu: `PS C:\Projects\PowerTool> dotnet build .\PowerToolClient.sln -c Release`
1. When prompted enter the Token password (if you don't know, ask Martin)... you will be prompted a lot
1. Use file `\PowerTool\PowerTool\Installer\bin\x64\Release\en-US\Installer.msi` for package
1. Add release date to ReleaseNotes.txt
1. Zip package (.msi + ReleaseNotes.txt + LegalNotices.txt)
1. Nahrat na "cortanu" a dat vedet 'release' teamu
1. Udelat **TAG** na devops

### Signature Check
To verify the MSI is correctly signed, you can check Properties => Digital Signatures.

To verify the MSI doesn't trigger Windows SmartScreen, you can run the installer, BUT... SmartScreen only triggers on files downloaded from the internet. So you either have to upload it somewhere and then download it or you can run the following in PowerShell:

```
$motw = @"
[ZoneTransfer]
ZoneId=3
"@

Set-Content -Path .\Installer.msi `
            -Stream Zone.Identifier `
            -Value $motw
```

This will mark the file the same way as if downloaded from the internet. You can verify that by checking Properties where you should see something like:

[[/.attachments/image-a62742ee-ae5a-4647-8c06-7de070c90cc5.png|image.png]]


---

## Build (for Release Candidate) - v2.0.0
via Visual Studio
1. Get required branch
2. Rebuild/build all solution with `Release` configuration (powershell: `C:\Code\PowerTool> dotnet build C:\Code\PowerTool\PowerToolClient.sln -c Release`)
3. Use file `\PowerTool\PowerTool\Installer\bin\x64\Release\en-US\Installer.msi` for package
4. Add release date to ReleaseNotes.txt
5. Zip package (.msi + ReleaseNotes.txt + LegalNotices.txt)
6. Nahrat na "cortanu" a dat vedet 'release' teamu
7. Udelat **TAG** na devops 

---

## Build (for Release Candidate) - v1.0.0
via Visual Studio
1. Get required branch
2. Rebuild/build all solution with `Release` configuration
3. Use file `\PowerTool\PowerToolClientInstaller\PowerToolClientIInstaller\PowerToolClientIInstaller.msi` for package
4. Add release date to ReleaseNotes.txt
5. Zip package (.msi + ReleaseNotes.txt)
6. Nahrat na "cortanu" a dat vedet Monice