Custom UI sequence by mela byt definovana v `UI.wxs`. Existuji out-of-the-box UI sequences a Dialogy, ale pokud se chteji delat nejake upravy, tak je potreba si napsat vlastni.

Note: Pro inspiraci lze vychazet z out-of-the-box veci, ktere by melo byt dostupne [zde](https://github.com/wixtoolset/wix/blob/develop/src/ext/UI/wixlib/WixUI_InstallDir.wxs).
Note: Example vychazi z out-of-the-box UI sequence `WixUI_InstallDir`.

Example:
```xml
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs">
    <?foreach WIXUIARCH in X86;X64;A64 ?>
    <Fragment>
        <UI Id="Dialogs_$(WIXUIARCH)">
            <Publish Dialog="LicenseAgreementDlg" Control="Print" Event="DoAction" Value="WixUIPrintEula_$(WIXUIARCH)" />
            <Publish Dialog="BrowseDlg" Control="OK" Event="DoAction" Value="WixUIValidatePath_$(WIXUIARCH)" Order="3" Condition="NOT WIXUI_DONTVALIDATEPATH" />
            <Publish Dialog="D_InstallDirectory" Control="Next" Event="DoAction" Value="WixUIValidatePath_$(WIXUIARCH)" Order="2" Condition="NOT WIXUI_DONTVALIDATEPATH" />
        </UI>

        <UIRef Id="Dialogs" />
    </Fragment>
    <?endforeach?>

    <Fragment>
        <UI Id="file Dialogs">
            <!-- DIALOG REFERENCES (CUSTOM) -->
            <DialogRef Id="D_BrowserUrl" />
            <DialogRef Id="D_InstallDirectory" />

            <!-- DIALOG REFERENCES (OOB) -->
            <DialogRef Id="BrowseDlg" />
            <DialogRef Id="DiskCostDlg" />
            <DialogRef Id="ErrorDlg" />
            <DialogRef Id="FatalError" />
            <DialogRef Id="FilesInUse" />
            <DialogRef Id="MsiRMFilesInUse" />
            <DialogRef Id="PrepareDlg" />
            <DialogRef Id="ProgressDlg" />
            <DialogRef Id="ResumeDlg" />
            <DialogRef Id="UserExit" />

            <!-- TEXT STYLES (OOB) -->
            <TextStyle Id="WixUI_Font_Normal" FaceName="Tahoma" Size="8" />
            <TextStyle Id="WixUI_Font_Bigger" FaceName="Tahoma" Size="12" />
            <TextStyle Id="WixUI_Font_Title" FaceName="Tahoma" Size="9" Bold="yes" />

            <Property Id="DefaultUIFont" Value="WixUI_Font_Normal" />

            <!-- DIALOG TREE -->
            <Publish Dialog="BrowseDlg" Control="OK" Event="SpawnDialog" Value="InvalidDirDlg" Order="4" Condition="NOT WIXUI_DONTVALIDATEPATH AND WIXUI_INSTALLDIR_VALID&lt;&gt;&quot;1&quot;" />

            <Publish Dialog="ExitDialog" Control="Finish" Event="DoAction" Value="CA_LaunchApplication" Order="999" Condition="WIXUI_EXITDIALOGOPTIONALCHECKBOX = 1 and NOT Installed" />
            <Publish Dialog="ExitDialog" Control="Finish" Event="EndDialog" Value="Return" Order="999" Condition="1"/>

            <Publish Dialog="WelcomeDlg" Control="Next" Event="NewDialog" Value="D_BrowserUrl" Condition="NOT Installed" />
            <Publish Dialog="WelcomeDlg" Control="Next" Event="NewDialog" Value="VerifyReadyDlg" Condition="Installed AND PATCH" />

            <Publish Dialog="D_BrowserUrl" Control="Back" Event="NewDialog" Value="WelcomeDlg" />
            <Publish Dialog="D_BrowserUrl" Control="Next" Event="NewDialog" Value="LicenseAgreementDlg" />

            <Publish Dialog="LicenseAgreementDlg" Control="Back" Event="NewDialog" Value="D_BrowserUrl" />
            <Publish Dialog="LicenseAgreementDlg" Control="Next" Event="NewDialog" Value="D_InstallDirectory" Condition="LicenseAccepted = &quot;1&quot;" />

            <Publish Dialog="D_InstallDirectory" Control="Back" Event="NewDialog" Value="LicenseAgreementDlg" />
            <Publish Dialog="D_InstallDirectory" Control="Next" Event="SetTargetPath" Value="[WIXUI_INSTALLDIR]" Order="1" />
            <Publish Dialog="D_InstallDirectory" Control="Next" Event="SpawnDialog" Value="InvalidDirDlg" Order="3" Condition="NOT WIXUI_DONTVALIDATEPATH AND WIXUI_INSTALLDIR_VALID&lt;&gt;&quot;1&quot;" />
            <Publish Dialog="D_InstallDirectory" Control="Next" Event="NewDialog" Value="VerifyReadyDlg" Order="4" Condition="WIXUI_DONTVALIDATEPATH OR WIXUI_INSTALLDIR_VALID=&quot;1&quot;" />
            <Publish Dialog="D_InstallDirectory" Control="ChangeFolder" Property="_BrowseProperty" Value="[WIXUI_INSTALLDIR]" Order="1" />
            <Publish Dialog="D_InstallDirectory" Control="ChangeFolder" Event="SpawnDialog" Value="BrowseDlg" Order="2" />

            <Publish Dialog="VerifyReadyDlg" Control="Back" Event="NewDialog" Value="D_InstallDirectory" Order="1" Condition="NOT Installed" />
            <Publish Dialog="VerifyReadyDlg" Control="Back" Event="NewDialog" Value="MaintenanceTypeDlg" Order="2" Condition="Installed AND NOT PATCH" />
            <Publish Dialog="VerifyReadyDlg" Control="Back" Event="NewDialog" Value="WelcomeDlg" Order="2" Condition="Installed AND PATCH" />

            <Publish Dialog="MaintenanceWelcomeDlg" Control="Next" Event="NewDialog" Value="MaintenanceTypeDlg" />

            <Publish Dialog="MaintenanceTypeDlg" Control="RepairButton" Event="NewDialog" Value="VerifyReadyDlg" />
            <Publish Dialog="MaintenanceTypeDlg" Control="RemoveButton" Event="NewDialog" Value="VerifyReadyDlg" />
            <Publish Dialog="MaintenanceTypeDlg" Control="Back" Event="NewDialog" Value="MaintenanceWelcomeDlg" />

            <Property Id="ARPNOMODIFY" Value="1" />
        </UI>

        <UIRef Id="WixUI_Common" />
    </Fragment>
</Wix>
```

Note: Do not ask about the `foreach` loop... taky nevim, bez toho to nefunguje

# UI
Zde je definovana UI sequence.

Note: 'file' v `Id` attributu by mel rikat, ze toto lze referencovat pouze v ramci toho file.

## DialogRef
Reference na dialogy, ktere se budou pouzivat. Je to stejne jako `using` v C# vicemene.

## TextStyle
Definice fontu, ktere se pouzivaji v dialogach. V example se jedna o default fonty, ktere se pouzivaji v out-of-the-box dialogach a localizacich, ale i tak je potreba je specifikovat.

Note: Teoreticky by toto mohlo byt definovane separatne.

## Property
See [variables](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/790/Package?anchor=properties).

## Publish
Definice co se ma stat, kdyz se v danem dialogu clickne na dany control a za jakych podminek.
