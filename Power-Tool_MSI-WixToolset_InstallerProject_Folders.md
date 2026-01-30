Vsechny directory paths, ktere je potreba k instalaci, by meli byt definovane v `Folders.wxs`.

Example:
```xml
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs">
    <Fragment>
        <StandardDirectory Id="ProgramFiles6432Folder">
            <Directory Id="INSTALLFOLDER" Name="!(wix.ApplicationPrefix)\!(wix.ApplicationName)"/>
        </StandardDirectory>

        <StandardDirectory Id="ProgramMenuFolder">
            <Directory Id="ProgramMenuApplicationFolder" Name="!(wix.ApplicationPrefix)"/>
        </StandardDirectory>

        <StandardDirectory Id="DesktopFolder" />
    </Fragment>
</Wix>
```

# StandardDirectory
System directory, e.g. Program Files, etc.
- `Id` - Id directory (v tomhle pripade se jedna o enum)

# Directory
Custom directory
- `Id` - Id directory
- `Name` - Nazev directory / structure

Note: Protoze `DesktopFolder` je `StandardDirectory` a nic v sobe neobsahuje, tak je technicky zbytecne definovat
Note: Directories se chainuji, e.g. pokud `ProgramFiles6432Folder` = `C:\Program Files`, tak pak `INSTALLFOLDER` = `C:\Program Files\!(wix.ApplicationPrefix)\!(wix.ApplicationName)`