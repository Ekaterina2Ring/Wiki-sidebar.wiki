[[_TOC_]]

# Installer
## Windows protected your PC
### Issue
When running the PowerTool Installer, Microsoft Defender can block it from executing if:
1. The installer was downloaded from the internet

   and

2. **Check apps and files** is enabled under Windows Security -> App & browser control -> Reputation-based protection

[[/.attachments/image-2eaa7482-38f7-4f90-837a-a334a253d322.png|image.png]]

### Solution (customer)
#### Run Anyway
1. Click `More info`
2. Click `Run anyway`

   [[/.attachments/image-653110c8-9dbc-449c-9aee-dc877a817c6f.png|image.png]]

#### Unblock File
1. Go to the properties of the Installer
2. Check `Unblock` under General -> Security
3. Click `OK`
4. Run the Installer

   [[/.attachments/image-c5ab2c52-aea7-4f0b-9623-ed32ec6bc62d.png|image.png]]

### Solution (developer)
Source: https://stackoverflow.com/a/66582477

Installer by se mel podepsat certifikatem, minimalne, aby mel Digital Signature.
Guide: https://ashley-tharp.medium.com/how-to-fix-windows-protected-your-pc-microsoft-defender-smartscreen-prevented-an-unrecognized-523bba473de
Note: Command bude jiny, protoze bude treba includenout i [timestamp](https://blog.codeinside.eu/2017/11/30/signing-with-signtool-dont-forget-the-timestamp/) a bylo by dobre includenout aj jine info (to se bude muset dohodnout / prozkoumat)

Aby Installer nezobrazoval `Publisher: Unknown publisher`, tak certificate, kterym je Installer podepsany, musi byt trusted systemem (melo by stacit Root CA)
Note: Pro tohle muze byt pouzit self-signed certificate, ale musi byt trusted

Aby Microsoft Defender prestal blokovat, tak:
- Installer musi byt podepsany, byt zaslan Microsoftu na [malware analysis](https://www.microsoft.com/en-us/wdsi/filesubmission) a pockat nejaky cas
  Note: V tomhle pripade to vypada, ze certificate muze byt self-signed, ale musi se pockat den nebo nekolik dni, nez to zabere
  nebo
- Installer musi byt podepsany Extended Validation (EV) code signing certificatem (tohle se musi koupit)
  nebo
- Installer musi byt podepsany "standard" (i.e. non-EV) code signing certificatem (tohle se musi koupit, ale levnejsi nez EV) a pockat nejaky cas
  Note: Cas vypada, ze zalezi na poctu downloads, priklady na SO jsou tisicich, takze pro nas asi napouzitelne
  nebo
- Pockat par let a mozna to prestane delat

TL;DR: Koupit `Extended Validation (EV) code signing certificate` a podepsat tim Installer