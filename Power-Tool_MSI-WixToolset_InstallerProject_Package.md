Package, ktery by mel byt definovany v `Package.wxs` je podstate (minimalne v nasem pripade) jako `Main` metoda v C#.

Aby bylo vsechno pekne oddelene, tak by se tu meli definovat features (componenty, ktere se budou instalovat), UI sequence reference, binary reference a variables / properties.

Example:
```xml
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs"
     xmlns:ui="http://wixtoolset.org/schemas/v4/wxs/ui">

    <Package Name="!(wix.ApplicationFullName)" Manufacturer="!(wix.ApplicationPrefix)" Version="2.0.0.0" UpgradeCode="e1e32674-13a7-4ade-a83b-2d94a7c0061f" >
        <MajorUpgrade DowngradeErrorMessage="!(loc.DowngradeError)" />

        <Feature Id="Main">
            <ComponentGroupRef Id="PowerToolClient" />
            <ComponentGroupRef Id="Shortcuts"/>
        </Feature>

        <ui:WixUI Id="Dialogs" InstallDirectory="INSTALLFOLDER"/>

        <Binary Id="PowerToolCA" SourceFile="$(var.WixCustomActions.TargetDir)\$(var.WixCustomActions.ProjectName).CA.dll" />

        <!-- WIX VARIABLES (CUSTOM) -->
        <WixVariable Id="ApplicationPrefix" Value="2Ring" />
        <WixVariable Id="ApplicationName" Value="Power Tool" />
        <WixVariable Id="ApplicationFullName" Value="2Ring Power Tool" />
        <WixVariable Id="ApplicationExe" Value="2Ring PowerToolClient.exe" />

        <!-- WIX VARIABLES (OOB) -->
        <WixVariable Id="WixUILicenseRtf" Value="Resources\2RingLicense.rtf" />
        <WixVariable Id="WixUIBannerBmp" Value="Resources\2ringlogo.png" />

        <!-- PROPERTIES (CUSTOM) -->
        <Property Id="CF_BROWSER_URL" Value="https://www.2ring.com/tryit" />
        <Property Id="CF_CREATE_SHORTCUT_DESKTOP" Value="1" />
        <Property Id="CF_CREATE_SHORTCUT_STARTMENU" Value="1" />
        <Property Id="CF_RUN_ON_STARTUP" Value="1" />

        <!-- PROPERTIES (OOB) -->
        <Property Id="WIXUI_EXITDIALOGOPTIONALCHECKBOXTEXT" Value="Launch !(wix.ApplicationFullName)" />
    </Package>
</Wix>
```

# Package
Attributy by meli byt self-explanatory, ale:
- `Name` - Nazev application
- `Manufacturer` - Nazev firmy
- `Version` - Verze aplikace
- `UpgradeCode` - GUID pro detekci, zda aplikace je uz nainstalovana

Note: Nektere attributy maji aj built-in variables, jejich hodnota matchuje hodnotu attributu, ale kvuli vetsi flexibilite je nepouzivame a misto toho pouzivame [WiX variables](#variables).

```xml
<Package Name="!(wix.ApplicationFullName)" Manufacturer="!(wix.ApplicationPrefix)" Version="2.0.0.0" UpgradeCode="e1e32674-13a7-4ade-a83b-2d94a7c0061f" >
</Package>
```

# Features
Definuje jake component groupy se nainstaluji, pokud se instaluje dana feature.

Pro nase ucely staci jedna feature, kde budou zareferencovany vsechny component groupy, ale kdybych jich bylo vice a pouzila by se special dialog sequence, tak to bude vypadat podobne jako kdyz se treba instaluje SQL a vybiraji se features k instalaci.

Note: Nejsem si jisty, zda kdyz je definovana pouze jedna feature, tak je default nebo zda se instaluji vsechny.

```xml
<Feature Id="Main">
    <ComponentGroupRef Id="PowerToolClient" />
    <ComponentGroupRef Id="Shortcuts"/>
</Feature>
```

## Component Groups
Definuje componenty v dane component groupe. Component definuje jake zmeny v systemu se maji stat a za jakych podminek, e.g. vytvoreni shortcuts, odstraneni slozek, uprava registru, etc.

Note: Component groupa pro application se definuje v [projectu](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/778/Installer-Project?anchor=application).

```xml
<ComponentGroup Id="Shortcuts" Directory="INSTALLFOLDER">
    <Component Id="StartMenuShortcut" Guid="e1e32674-13a7-4ade-a83b-2d94a7c0061d" Condition="CF_CREATE_SHORTCUT_STARTMENU">
        <Shortcut Name="!(wix.ApplicationFullName)" Directory="ProgramMenuApplicationFolder" Target="[INSTALLFOLDER]\!(wix.ApplicationExe)" />
        <RemoveFolder Id="ProgramMenuApplicationFolder" Directory="ProgramMenuApplicationFolder" On="uninstall"/>
        <RegistryValue Root="HKCU" Key="Software\!(wix.ApplicationPrefix)\!(wix.ApplicationName)" Name="installed" Type="integer" Value="1" KeyPath="yes"/>
    </Component>
    <Component Id="DesktopShortcut" Guid="305dc292-f9af-4961-9fd1-bf38f5ad08db" Condition="CF_CREATE_SHORTCUT_DESKTOP">
        <Shortcut Name="!(wix.ApplicationFullName)" Directory="DesktopFolder" Target="[INSTALLFOLDER]\!(wix.ApplicationExe)" />
        <RemoveFolder Id="DesktopFolder" On="uninstall"/>
        <RegistryValue Root="HKCU" Key="Software\!(wix.ApplicationPrefix)\!(wix.ApplicationName)" Name="installed" Type="integer" Value="1" KeyPath="yes"/>
    </Component>
    <Component Id="OnStartUp" Guid="A29F6E1F-078C-4D36-B26E-E8D234749084" Condition="CF_RUN_ON_STARTUP">
        <RegistryValue Root="HKCU" Key="Software\Microsoft\Windows\CurrentVersion\Run" Name="!(wix.ApplicationFullName)" Type="string" Value="[INSTALLFOLDER]!(wix.ApplicationExe)" KeyPath="yes"/>
    </Component>
</ComponentGroup>
```

# UI
Definuje jakou UI sequence (podle ID) instalator pouzije.

Note: `InstallDirectory` attribute tu funguje jako parameter pro tuto specifickou UI sequence a pro jine nemusi byt potreba.

```xml
<ui:WixUI Id="Dialogs" InstallDirectory="INSTALLFOLDER"/>
```

# Binaries
Definuje binary file (.dll, .exe) reference, ktere se pak daji pouzit na ruznych mistech projectu (podle `Id`). Ve vetsine pripadu se jedna o CA.

Note: `SourceFile` musi byt absolute path k binary file.
Note: Example pouziva [Project Reference Variables](https://wixtoolset.org/docs/v3/votive/votive_project_references/).

```xml
<Binary Id="PowerToolCA" SourceFile="$(var.WixCustomActions.TargetDir)\$(var.WixCustomActions.ProjectName).CA.dll" />
```

# Variables
## WiX Variables
Jedna se v podstate o placeholdery, ktere se nahradi behem buildu, i.e. constanty.

```xml
<WixVariable Id="ApplicationPrefix" Value="2Ring" />
```

Pouziti je `!(wix.XXX)`, kde `XXX` je variable ID.

## Localization Variables
See [Localization](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/789/Localization)

## Properties
Actual variables, jejich hodnota se resolvne behem runtime a binduji se na dialog elementy.

```xml
<Property Id="WIXUI_EXITDIALOGOPTIONALCHECKBOXTEXT" Value="Launch !(wix.ApplicationFullName)" />
```

Pouziti je `[XXX]`, kde `XXX` je property ID.

