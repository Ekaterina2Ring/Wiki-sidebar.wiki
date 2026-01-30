[[_TOC_]]

##Names Convention
Instance Name: `DW_910`
Virtual directory path: `/DW_910`
DB Name: `DW_910`

Use additional connection string setting: N

DB User for DW Application: `DW_910_DWApplication`
DB User for DW IDP: `DW_910_DWIdp`
DB User for DW Connectors API: `DW_910_DWConnectorsApi`
DB User for DW Notificator: `DW_910_DWNotificator`
DB User for DW Notificator API: `DW_910_DWNotificatorApi`

Application Pool for DW applications: `DW_910_app`
Application Pool for DW IDP: `DW_910_idp`
Application Pool for DW Connectors API: `DW_910_connectors`

Example:
[[/.attachments/image-09fe2050-7497-4e90-adc6-a386c866b940.png|image.png]]

## Post Install
Legacy connectory potrebuji pro uzivatele, pod kterym bezi Windows Service, mit prava na DW AES klici a RSA containeru. Toho se da docilit pustenim scriptu nebo manualnim pridanim permissions.

### Script
Pustit PowerShell script `\DWConnectors\Scripts\Testing\AddPermissions_NetworkService.ps1`. Ten pak automaticky prida prava na potrebny AES klic a RSA container.

### Manual
#### Step 1
Go to folder where is DW deployed (`C:\inetpub\wwwroot\DW_910\settings`)
- right click on `aes.key` select `Properties`
- navigate to `Security` tab
- `Edit`
- `Add...`
- type `NETWORK SERVICE`
- `Check Names`
- `OK`
- select `NETWORK SERVICE` user and give him rights atleast for `Read & execute` and `Read`
- `OK`

[[/.attachments/DW_830_postInstall-09b0588b-ef7c-4ff2-a3ca-933d879039ed.png|DW_830_postInstall.png]]

#### Step 2 
Open `cmd` as Administartor and run this commnad: `aspnet_regiis -pa DW_910 "NT AUTHORITY\NETWORK SERVICE"`

**if it doesn't work** 
- go through `cmd` to: `C:\Windows\Microsoft.NET\Framework\v4.0.30319`
_note: replace `v4.0.30319` with the newest version you have_
- now run: `aspnet_regiis.exe -pa DW_910 "NT AUTHORITY\NETWORK SERVICE"`

--------------------------------------------------------------------

# Troubleshouting
Note: Tyka se Win2012 (MODI)
## Old PowerShell
Install PowerShell 5.1 
https://docs.microsoft.com/cs-cz/powershell/scripting/windows-powershell/wmf/setup/install-configure?view=powershell-7.1

## PS Module Missing
### Can't install nuget repository
`[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12`
### Can't find module (nuget is installed)
`Register-PSRepository -Default`

## Bad Getaway 503.2 (error while uploading partial manifest)
Go to `~\inetpub\wwwroot\DW_920` to `web.conf` and change to `ModSecurity enabled="false"`

--------------------------------------------------------------------

