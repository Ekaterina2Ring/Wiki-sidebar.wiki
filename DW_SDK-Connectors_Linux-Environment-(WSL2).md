# Linux Environment (WSL2)
- wsl2 - Ubuntu 22.04
https://learn.microsoft.com/en-us/windows/wsl/install

_Note: sometime update system_
```
sudo apt update 
sudo apt upgrade -y
```

- dotnet repo
https://learn.microsoft.com/en-us/dotnet/core/install/linux-ubuntu-2004
```
wget https://packages.microsoft.com/config/ubuntu/20.04/packages-microsoft-prod.deb -O packages-microsoft-prod.deb
sudo dpkg -i packages-microsoft-prod.deb
rm packages-microsoft-prod.deb

sudo apt update
```
- install dotnet
```
sudo apt install dotnet-sdk-6.0
```
_Note: Problem: `A fatal error occurred. The folder [/usr/share/dotnet/host/fxr] does not exist`_
https://stackoverflow.com/questions/73753672/a-fatal-error-occurred-the-folder-usr-share-dotnet-host-fxr-does-not-exist

- install nodejs
```
sudo apt-get install nodejs
sudo apt install npm
```
_Install latest versions:_
https://www.freecodecamp.org/news/how-to-install-node-js-on-ubuntu/
_Note:_
```
dita@DLBPLCHOVAD:~/DWConnectors/Build/Sdk/Five9$ node -v
v20.11.0
dita@DLBPLCHOVAD:~/DWConnectors/Build/Sdk/Five9$ npm -v
10.3.0

on win:
PS C:\Projects\DWConnectors\Build\Sdk\Five9> npm --version
8.15.0
PS C:\Projects\DWConnectors\Build\Sdk\Five9> node --version
v16.17.0
```

- VS Code Extensions
https://code.visualstudio.com/docs/remote/wsl

- Install git
https://learn.microsoft.com/en-us/windows/wsl/tutorials/wsl-git
```
sudo apt-get install git
```
- configure git
```
git config --global user.email "<email>"
git config --global user.name "<username>"
```
- code signing 
https://devops.2ring.com/2Ring/!ProductBacklog-Green/_wiki/wikis/!ProductBacklog-Green.wiki/436/Code-signing

- clone git
```
git clone https://devops.2ring.com/2Ring/\!ProductBacklog-LBC/_git/DWConnectors
```
-----

- open vs code
navigate to directory in Ubuntu and run `code .` and work in code :)
```
dita@DLBPLCHOVAD:~/DWConnectors/ConnectorsSdk$ code .

```

- Verify environment
```
dita@DLBPLCHOVAD:~/DWConnectors/Build/Sdk/Five9$ npm run manifest
...
Success

dita@DLBPLCHOVAD:~/DWConnectors/ConnectorsSdk/Five9$ dotnet build -c Release
...
Success
```

- Assign execute permissions to SignTool by running the following (change path if needed):
```
chmod +x /Code/2Ring/DWConnectors/ConnectorsSdk/certificate/SignTool
```


---

Notes:
[Optional] 
Install GUI - https://ubuntu.com/tutorials/install-ubuntu-on-wsl2-on-windows-11-with-gui-support#5-install-and-use-a-gui-package

---
##[GIT SSH Setup](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/821/GIT-SSH)

Or  https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/32/SSH-Keys-for-DevOps

## Zapomenute heslo do WSL
https://itsfoss.com/reset-linux-password-wsl/