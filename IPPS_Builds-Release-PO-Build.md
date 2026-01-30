# Builds - Release & PO Build

## Navigation
- [Set-Background-IPPS-Settings](./Builds-%2D-Release-+-PO-Build/Set-Background-IPPS-Settings)
- [Build-Testing](./Builds-%2D-Release-+-PO-Build/Build-Testing)

---

# PO Build
Product Owner build je na modim (https://modi.2ring.cz:8443), aktualni je PO Build New
1. Zbuildi vsechny produkty
2. Nakopiruje instalatory do vlastni slozky
3. Odinstaluje vse - databaze, aplikace, sluzby
4. Obnovi pripravenou databazi, provede upgrade a vlozi testovaci data
5. Nainstaluje aplikaci (web)
5. Nainstaluje sluzby, sluzby nespousti

Je potreba vysledek zkontrolovat v logu - posledni step nezpropaguje chyby do celeho buildu i kdyz se nepovede.
Je potreba overit, ze se web preinstaloval.

### Troubeshouting:
Overeni, ze je nainstalovana DB/Aplikace
PowerShell: `get-wmiobject Win32_Product | Format-Table IdentifyingNumber, Name`
Rucni odinstalace databaze: `MsiExec.exe /x{54beb3b0-7795-11de-8a39-0800200c9a66} /qn`
Rucni odinstalace aplikace: `MsiExec.exe /x{56bd86e0-828b-11de-8a39-0800200c9a66} /qn`
Baliky jsou v adresari /Documents/POBuild/2Ring_IPPS_POBuild_v*


# Release Build
Build je na modim (https://modi.2ring.cz:8443)
Postup pre-release:
1. Zkontrolovat Release Notes (doplnit datum vydani)
-- Web/ZUnifiedInstaller/Resources/IPPS_Release_Notes.txt
1. Zkontrolovat Legal Notices (zvednout verze produktu, upravit knihovny)
-- Publish/ - soubor legal_notices.txt jde do instalatoru, ostatni LegalNotices jdou do baliku 
-- https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&pagePath=%2FLicense%2FIPPS&pageId=548
2. Nakopirovat aktualni dokumentaci do gitu 
-- Publish/Documentation/Admin 
-- Publish/Documentation/User
3. Pokud se zmenil Desktop Client nebo Office Addiny, udelat nove msi a nakopirovat do gitu
-- Publish/DesktopClient
-- Publish/ExcelAddin
-- Publish/OutlookAddin
-- Publish/WorkAddin
4. Zvednout/zkontrolovat verze - Databaze, Aplikace, ...

Postup release:
1. Spustit build `Build All` na potrebnem branchi
2. Po uspesnem buildu oznacit tagem `Release`
3. Spustit build `SyncTool` na potrebnem branchi
4. Po uspesnem buildu oznacit takem `Release`
5. Spustit build `Distribution Full`, ten nakombinuje Artifacty z predchazejicich buildu
6. Artifakty z buildu `Distribution Full` stahnout, zkontrolovat a nakopirovat na cortanu


