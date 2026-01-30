## NOTICE  
Before running this script, confirm that the SqlServer PowerShell module is available on the computer by executing the following PowerShell cmdlet:  
`Get-Module -Name SqlServer -ListAvailable`

If the command returns nothing, the module needs to be installed first. To install the SqlServer module, run the command below in an elevated PowerShell session (start a PowerShell session as an administrator):  
`Install-Module -Name SqlServer -AllowClobber`

# Legal Notices

## Microsoft.PowerShell.Utility
(https://docs.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/?view=powershell-7.2)

New-Object
Read-Host
Set-Variable
Write-Error
Write-Host
Write-Output
Write-Warning

## SqlServer
(https://docs.microsoft.com/en-us/powershell/module/sqlserver/?view=sqlserver-ps)

Backup-SqlDatabase
Invoke-Sqlcmd
Restore-SqlDatabase

## Microsoft.PowerShell.Management
(https://docs.microsoft.com/en-us/powershell/module/microsoft.powershell.management/?view=powershell-7.2)

Get-ChildItem
Get-Location
Get-Service
Join-Path
Remove-Item
Set-Location
Test-Path

## Microsoft.PowerShell.Core
(https://docs.microsoft.com/en-us/powershell/module/microsoft.powershell.core/?view=powershell-7.2)

Foreach-Object
Where-Object

pozn. koukal jsem na všechny potřebné knihovny(moduly) ve verzi 5.1 a obsahují všechny potřebné funcke, takže by mělo stačit mít verzi powershellu 5.1 a vyšší