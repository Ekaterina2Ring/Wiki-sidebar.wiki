Vsechny custom dialogs by meli byt v `Dialogs` folderu a separatnim folderu, ktery matchuje dialog Id.

Example:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs">
    <Fragment>
        <UI>
            <Dialog Id="D_InstallDirectory" Width="370" Height="270" Title="!(loc.InstallDirDlg_Title)">
                <Control Id="Next" Type="PushButton" X="236" Y="243" Width="56" Height="17" Default="yes" Text="!(loc.WixUINext)" />
                <Control Id="Back" Type="PushButton" X="180" Y="243" Width="56" Height="17" Text="!(loc.WixUIBack)" />
                <Control Id="Cancel" Type="PushButton" X="304" Y="243" Width="56" Height="17" Cancel="yes" Text="!(loc.WixUICancel)">
                    <Publish Event="SpawnDialog" Value="CancelDlg" />
                </Control>

                <Control Id="Description" Type="Text" X="25" Y="23" Width="260" Height="30" Transparent="yes" NoPrefix="yes" Text="!(loc.InstallDirDlgDescription)" />
                <Control Id="Title" Type="Text" X="15" Y="6" Width="200" Height="15" Transparent="yes" NoPrefix="yes" Text="!(loc.InstallDirDlgTitle)" />
                <Control Id="BannerBitmap" Type="Bitmap" X="0" Y="0" Width="370" Height="44" TabSkip="no" Text="!(loc.InstallDirDlgBannerBitmap)" />
                <Control Id="BannerLine" Type="Line" X="0" Y="44" Width="370" Height="0" />
                <Control Id="BottomLine" Type="Line" X="0" Y="234" Width="370" Height="0" />

                <Control Id="FolderLabel" Type="Text" X="20" Y="60" Width="290" Height="30" NoPrefix="yes" Text="!(loc.InstallDirDlgFolderLabel)" />
                <Control Id="Folder" Type="PathEdit" X="20" Y="100" Width="320" Height="18" Property="WIXUI_INSTALLDIR" Indirect="yes" />
                <Control Id="ChangeFolder" Type="PushButton" X="20" Y="120" Width="56" Height="17" Text="!(loc.InstallDirDlgChange)" />

                <Control Id="StartMenuShortcutCheckBox" Type="CheckBox" X="20" Y="160" Width="290" Height="17" Property="CF_CREATE_SHORTCUT_STARTMENU" CheckBoxValue="1" Text="Create Start Menu shortcut" />
                <Control Id="DesktopShortcutCheckBox" Type="CheckBox" X="20" Y="180" Width="290" Height="17" Property="CF_CREATE_SHORTCUT_DESKTOP" CheckBoxValue="1" Text="Create Desktop shortcut" />
                <Control Id="OnStartUpCheckBox" Type="CheckBox" X="20" Y="200" Width="290" Height="17" Property="CF_RUN_ON_STARTUP" CheckBoxValue="1" Text="Run !(wix.ApplicationFullName) when the computer starts" />
            </Dialog>
        </UI>
    </Fragment>
</Wix>
```

# Dialog
Definuje dialog, i.e. okno, ktere se muze zobrazit behem instalace. Logiku zobrazeni si ridi [UI sequence](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/791/UI).
- `Id` - Id dialogu, ktere se pouziva k referenci v UI sequence
- `Width` - Sirka dialogu
- `Height` - Vyska dialogu
- `Title` - Titulek dialogu

## Controls
Definuje control, ktery bude v dialogu. Kazdy control type ma vlastni set allowed a required attributes, ktere jsou popsane v [officialni dokumentaci](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/775/MSI-(Wixtoolset)?anchor=documentation).

Note: Controls se renderuji v poradi, ve kterem jsou definovane.
Note: `Property` attribute funguje jako two way binding ve WPF.
Note: `CheckboxValue` attribute definuje hodnotu controlu pro checked state a ne default hodnotu.