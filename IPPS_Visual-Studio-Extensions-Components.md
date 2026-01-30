[[_TOC_]]

## Desktop Client & MS Addins
Extensions:
Microsoft visual Studio Installer Projects
https://marketplace.visualstudio.com/items?itemName=VisualStudioClient.MicrosoftVisualStudio2017InstallerProjects

### Certificate
Generate procedure:
1. Open the Visual Studio command prompt as an Administrator.
2. Navigate to the folder where you want to create the certificate files.
3. To create a certificate and a private key file, run the following command:
```
makecert -r -pe -n "CN=2Ring-CZ" -a sha256 -cy authority -sky signature -sv 2RingIppsCertificate.pvk 2RingIppsCertificate.cer
```
4. To convert the files into a .pfx file, run the following command:
```
pvk2pfx -pvk 2RingIppsCertificate.pvk -spc 2RingIppsCertificate.cer -pfx 2RingIppsCertificate.pfx
```
password: TwoRing

## CTI Bridge

Components:
Desktop development with C++
[[/.attachments/obrazek-5a173ea6-4b97-46b9-98b6-9ea8316d408a.png|obrazek.png]]

C++ ATL a C++ MFC for latest build tools
[[/.attachments/obrazek-a4eef57d-e49f-4900-a47d-7528241a0865.png|obrazek.png]]

