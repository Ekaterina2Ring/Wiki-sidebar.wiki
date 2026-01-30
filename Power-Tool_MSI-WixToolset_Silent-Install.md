# Silent Install
Silent install allows for an unattended installation of the 2Ring PowerTool.

Open Command Prompt as Administrator

Run the following command

`msiexec /i "<PATH_TO_INSTALLER>" INSTALLFOLDER="<INSTALLATION_FOLDER>" /quiet CF_BROWSER_URL=<CF_BROWSER_URL>`

<PATH_TO_INSTALLER> - path to the 2Ring PowerTool installer
<INSTALLATION_FOLDER> - path to a directory, where the 2Ring PowerTool will be installed
<CF_BROWSER_URL> - URL of 2Ring IPPS installed in the environment

`/i` - install
`/qn` - pusti jako silent (melo by byt to same jako /quiet)
`/qb` - pusti jako silent s progress barem
`/l*v install.log` - vytovri install.log file, kde vyloguje chyby atd.
`INSTALLFOLDER=C:\MYDIR` - zmeni lokaci kam se aplikace nainstaluje
`CF_BROWSER_URL` - doplni StartUrl do appsettings.json

ukazkove commands:
`msiexec /i "C:\2RingPowerTool.msi" INSTALLFOLDER="C:\2Ring PowerTool" /quiet CF_BROWSER_URL=https://ipps.2ring.com/Ipps`
`msiexec /i Installer.msi INSTALLFOLDER=C:\MYDIR /qb /l*v install.log`