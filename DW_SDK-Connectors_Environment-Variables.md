# On-prem (Windows)

Buildy pro SDK connectory pouzivaji systemove environment variables pro prepsani hodnot connector settingu, ktere jsou v manifestech.

Existuje staticka environment variables, ktera je treba mit nastavenou:

- `TwoRing_KEY_PATH` - cesta ke klici, kterym se de/cryptuji environment variables

Syntax pro environment variables (pro connector settingy) je `TwoRing_$ConnectorName_$SettingSystemName`, kde:

- `$ConnectorName` - nazev connectoru v DW po buildu, odpovida hodnote v `grunt.config('Connector_Name')`
- `$SettingSystemName` - hodnota `systemName` v manifest.json pro dany connector setting

Pokud je treba dynamicke hodnoty, e.g. nazev Uccx databaze, tak syntax je `$(GruntConfigValue)_abc`, kde:
- `GruntConfig` - nazev grunt.config variable, kterou se nahradi placeholder

Example: `$(DW_Database)_$(Connector_Name)`

Proc se to dela:
- Aby se nemuselo po kazdem buildu manualne vyplnovat pres GUI
- Nektere DW API endpointy vyzaduji, aby byl connector v korektnim stavu, e.g. vyplnene vsechny required settings

Jak to funguje:
- `manifest.json` se po slozeni vytahne do pameti
- Pro-iteruji se connector settingy a zkusi se najit odpovidajici environment variable
- Pokud se najde a setting nema byt encrypted, tak se jeji hodnota vlozi do `initialValue`
- Pokud se najde a setting ma byt encrypted, tak se jeji hodnota decryptuje a pote vlozi do `initialValue`
- Pokud se nenajde, tak se nic nedeje

Environment variables lze vytvorit manualne nebo pomoci PowerShell scriptu v `\Build\Sdk\Tools\EnvironmentVariables` (scripty maji READ_ME s popisem jak funguji).

> **Note**: Pokud se vytvari manualne, tak je treba nezapomenout na zacryptovani hodnoty pro settingy, ktere maji byt cryptovane.

# Cloud (Linux)
Pouziji se systemove environment variables pro prepsani hodnot connector settingu, ktere jsou v manifestech.

Navod na naastaveni na linuxu: https://tecadmin.net/setting-up-environment-variables-on-ubuntu/
```
sudo nano /etc/profile.d/two-ring-env.sh 

/etc/profile.d/two-ring-env.sh 
-------------------------------

export TwoRing_KEY_PATH="/home/dita/settings/key.pem"
export TwoRing_Salesforce_ApiUrl="https://2ring-c-dev-ed.develop.my.salesforce.com/"

```
The next time the user logged in will automatically set the environment variables. 

---

Je potreba mit privatni klic a v environment variable cestu k nemu:
`TwoRing_KEY_PATH="c:\Projects\Settings\key.pem"`

C# implementace: `Tools/Security/EncrypApp/`

Pozite cryptovani
- RSA, keySizeInBits: 2048
- padding: OaepSHA256


