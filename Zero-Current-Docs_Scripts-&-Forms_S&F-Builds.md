# Release a PO Builds
## Local build

Spustit soubor CreateInstallationPackage.cmd

Vysledkem je zip soubor v adresari `C:\Program Files\2Ring\SF`

## Azure Pipelines

Build je definovan v souboru `azure-pipelines.yml`

Popis jednotlivych kroku:
1. Instalace baliku pres npm
2. Instalace gulp-u globalne
3. Build WebAPI projektu pomoci MSBuild tasku
4. Build Database projektu pomoci MSBuild tasku
5. Transform web.config souboru pro WebAPI pomoci FileTransform tasku
6. Build Client a Reporting projektu (kompilace typescriptu, kompilace kaskadovych stylu) a post build stepy pomoci gulp tasku `buildPackages --env=production`. V tomto tasku se prekopiruji buildy projektu do adresare `C:/Program Files/2Ring/SF`
7. Vytvoreni web package promoci grunt tasku `createWebDeployPackage`. Tento krok vytvori balik, ktery kze importovat jako web do IIS.
8. Kopirovani vytvoreneho baliku do 'Staging' oblasti (nutne kvuli vytvoreni Artifact souboru)
9. Zabaleni vytvoreneho baliku do zip souboru
10. Publish Artifacts

## TeamCity

Buildy pro S&F jsou modim: http://modi.2ring.cz:8080/project/ScriptsAndForms?mode=builds

### Build PO_Database
Slouzi k buildu a preinstalaci databaze pro Product Owner revize. Je treba spustit pouze pri zmene databazoveho schematu.

Kroky buildu:
1. Instalace baliku pres npm
2. Instalace gulpu
3. Build Database projektu pomoci MSBuild tasku
4. Post build stepy pro databazovy projekt (`gulp db-postBuild --env=teamcityModi --sqlServer=localhost`). Zkopiruje soubory do Snapshots adresare, zkopiruje soubory pro distribuci do adresare `C:/Program Files/2Ring/SF/Install/ScriptsAndForms_vX.X.X/Database`, kde X.X.X je cislo verze.
5. Preinstaluje databazi. Gulp task `reinstallDatabase --env=TeamcityModi --sqlServer=localhost`

### Build PO_Web
Slouzi k buildu a instalaci webove casti S&F pro Product Owner revize.

Kroky buildu:
1. Istalace baliku pres npm
2. Smazani stare instalace `grunt deleteWebPackage --env=TeamcityModi --sqlServer=localhost`
3. Provede build vsech webovych casti a zkopiruje do `C:\Program Files\2Ring\SF` , task `gulp buildAndPreparePackageWithLicense --env=teamcityModi`
4. Vytvoreni web package promoci grunt tasku `createWebDeployPackage`. Tento krok vytvori balik, ktery kze importovat jako web do IIS.
5. Nainstaluje webovy balik do IIS. Task `grunt deployWebPackage --env=TeamcityModi --sqlServer=localhost`

### Build Release
Slouzi k priprave distribucniho baliku.

Kroky buildu:
1. Instalaci baliku pres npm
2. Build Database projektu pomoci MSBuild tasku
3. Build WebAPI projektu pomoci MSBuild tasku
4. Build Client a Reporting projektu (kompilace typescriptu, kompilace kaskadovych stylu) a post build stepy pomoci gulp tasku `buildPackages --env=production`. V tomto tasku se prekopiruji buildy projektu do adresare `C:/Program Files/2Ring/SF`
5. Transform web.config souboru pro WebAPI pomoci MSBuild tasku (targets: Transform, CMD parameters: /p:Configuration=Release)
6. Zkopirovani transformovaneho web.config souboru do `Program Files`, task `gulp WebAPI-copyToProgramFiles-config --env=production`
7. Vytvoreni web package promoci grunt tasku `createWebDeployPackage`. Tento krok vytvori balik, ktery kze importovat jako web do IIS.
8. Zabaleni vytvoreneho baliku do zip souboru

# Post release kroky
Po vydani baliku (nebo pred zacatkem prace na dalsi verzi) je potreba nahrat nejnovejsi snapshoty do databazoveho projektu a pridat radky v release notes souboru (zapsat datum vydani a vytvorit novy odstavec pro dalsi verzi). Idealne i zvednout verzi pro dalsi vyvoj.


# Instalace z distribucniho baliku
1. Instalace databaze
    1.1. Rozbaleni distribucniho zip souboru a navigace do adresare Database
    1.2. Upravit Connection.xml
    1.3. Nainstalovat spustenim Install.cmd

2. IIS -> Nastaveni -> Importovat aplikaci
    zvolit zip soubor v adresari Web, vyplnit parametry je-li treba a otestovat

# Vyvoj na Scripts&Forms
Repository je git-oveho typu na adrese https://devops.2ring.com/2Ring/_git/ScriptAndFormsGit

## Rozchozeni buildu
Nejdrive je treba otestovat nainstalovane verze node a npm prikazy
```
npm -v
node -v
```
Testovane prostredi:
NPM: 6.13.4
NODE: v12.16.1

Po vytazeni repository je treba nainstalovan npm baliky prikazem `npm install`.
Pro celkovy test buildu je vhodne zkusit udelat distribucni balicek (spustit soubor CreateInstallationPackage.cmd v adresari Build) a vyresit problemy se zavistlostmi baliku.

## Rozchozeni prostredi
### Databaze
Nainstalovat (preinstalovat) databazi. Z oficialniho distribucniho baliku, nebo z lokalniho distribucniho baliku (vytvoreneho v predchozim stepu).

### Web
1. Web bezi na IIS. Po otevreni Visual Studia (2017 v administratorskem modu) a rebuildu solution by se mela objevit slozka na IIS s nazvem SF a pod-weby WebAPI, Client, Reporting (a dalsimi slozkami, ktere jsou v repository). Pokud se nestane, je nutne pridat web rucne a nasmerovat na adresar, kde je vytazene repository. Pokud neni WebAPI, Client nebo Reporting typu aplikace, ale typu folder, je potreba prevest na aplikaci.

2. Overit connection string we WebAPI/web.config (uplne dole), aby odpovidal nainstalovane databazi.

3. Nahrat licensi do adresare WebAPI/License/ (pokud neni)

4. Nahrat PublicKey.xml z gadgetu do adresare WebAPI/PublicKey/. S&F vzdy funguji v kooperaci s gadgety, tento soubor je unikatni pro kazdou instalaci gadgetu, takze je vzdy zavisly na konkretnim prostredi. I pro vyvoj je nutne mit zakladni znalosti prace s gadgety.

5. Overit funkcnosti pridanim stranek do gadgetu (napr. do browser gadgetu).
Priklad URL pro Client site: https://dlbplchovad.soitron.as/SF/Client/?form=example&CustomerName=2Ring&CustomerNumber=123456&CallID=123#
Priklad URL pro Reporting site: https://dlbplchovad.soitron.as/SF/Reporting
Je treba zaskrtnout Permissions minimalne pro Access Token a Identity Token.

## Vyvoj

Scripts&Forms obsahuje 4 funkcni projekty.
`Database` a `WebAPI` se vyvyji ve Visual Studio (2017). Existuji tasky na build techto projektu, ale ty se pouzivaji pro vytvoreni distribucnich baliku, pri vyvoje je neni nutne pouzivat.
`Client` a `Reporting` jsou typescriptove projekty a vyvijeji ve Visual Studiu Code. K jejich buildu je nutne pouzivat gulpove tasky.
`Build` adresar obsahuje defince buildu, rozdelenou po projektech do jednotlivych souboru. Jsou psane v gulp-u.

### Zakladni tasky pro vyvoj

#### gulp client-all
Provede celkovy build projektu `Client`. Stahne vsechny potrebne baliky, nakopiruje na spravna mista, provede build typesciptovych souboru, zkompiluje kaskadove styly.

#### gulp client-develop
Vyvojarsky build, pokud se nemenily zavislosti projektu. Zkompiluje typescriptove soubory a kaskadove styly.

#### gulp reporting-all
Provede celkovy build projektu `Reporting`.

#### gulp reporting-develop
Vyvojarsky build, pokud se nemenily zavislosti projektu. Zkompiluje typescriptove soubory a kaskadove styly.
