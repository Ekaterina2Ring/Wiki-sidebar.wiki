# Dev Guide - Dev Environment

## Navigation
 - [IIS ModSecurity](./IIS-ModSecurity)
 - [IIS SSL Certificate](./IIS-SSL-Certificate)
 - [IIS - Certificate](./IIS-%2D-Certificate)
 - [IIS - Certificate 2](./IIS-%2D-Certificate-2)
 - [Develop with VS Code](./Develop-with-VS-Code)
 - [VS Code Extensions](./VS-Code-Extensions)
 - [VS Code Settings (Jirka)](./VS-Code-Settings-(Jirka))
 - [Jabber](./Jabber)
 - [NGROK](./NGROK)

---

# General
 - [Visual Studio Code](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/881/VS-Code-Extensions)
 - [.Net](https://dotnet.microsoft.com/en-us/download) (SDK, Runtime, ASP .Net)
 - IIS Enable (to zvladnes)
   - [rewrite module](https://www.iis.net/downloads/microsoft/url-rewrite)
   - [Setup Certificate](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/985/IIS-SSL-Certificate)
 - MS SQL Server Developer (LTS)
   - Mixed Mode
   - Default Instance
   - Collation - `SQL_Latin1_General_CP1_CI_AS` / `SQL_Latin1_General_CP1250_CS_AS`
   - Users
     - `SqlBuild` (default password)
     - `DWApplication` (default password) - Overit, zda a pro co je treba
   - [Sql Server Configuration Manager](https://docs.microsoft.com/en-us/sql/relational-databases/sql-server-configuration-manager?view=sql-server-ver16)
     - Shared Memory - `Enabled`
     - Named Pipes - `Enabled`
     - TCP/IP - `Enabled`
 - MS SQL Management Studio (LTS)
 - [Node.js (LTS)](https://nodejs.org/en/)
 - Git
   - Git Global Settings
     - Username
     - Password (nebo [SSH Keys](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/32/SSH-Keys-for-DevOps))
     - Email
     - [Disk H](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/987/GIT-Drive-H-(Windows))
   - [Code Signature](https://devops.2ring.com/2Ring/!ProductBacklog-Green/_wiki/wikis/!ProductBacklog-Green.wiki?wikiVersion=GBwikiMaster&pagePath=%2FHome%2FCode%20signing&pageId=436) 
   - Optional:
     - Prune remote branches during fetch - `true`

## Utils
- Microsoft Teams
- Cisco AnyConnect - available on `\\odin\ISO\software\Soitron MFA`
- Excalibur (MFA login) - on computer, on mobile
- Cisco Jabber
- Postman (nebo Insomnia nebo jina alternativa)

# DW
- ibm.csdk.4.50.FC7.WIN.zip
- ODBC Sources
  - magni.2Ring.cz_Avaya
    - ODBC Driver 17 for SQL Server
    - Name - `magni.2Ring.cz_Avaya`
    - Server - `magni.2Ring.cz`
    - With SQL Server authentication using a login ID and password entered by the user
    - Login ID - `DWApplication`
    - Password - default password
    - Default Database - `DW_AvayaConnector_Tests_wbcms`
  - magni.2Ring.cz_Uccx
    - ODBC Driver 17 for SQL Server
    - Name - `magni.2Ring.cz_Uccx`
    - Server - `magni.2Ring.cz`
    - With SQL Server authentication using a login ID and password entered by the user
    - Login ID - `DWApplication`
    - Password - default password
    - Default Database - `DW_UccxConnector_Tests_db_cra`
  - uccx15.2ring.cz
    - IBM Informix ODBC Driver (64-bit)
    - General
      - Data Source Name - `uccx15.2ring.cz`
    - Connection
      - Server Name - `uccx15_uccx`
      - Host Name - `uccx15.2ring.cz`
      - Service - `1504`
      - Protocol - `olsoctcp`
      - Database Name - `db_cra`
      - User Id - `uccxhruser`
      - Password - default password (pro uccxhruser)
    - Environment
      - Client Locale - `cs_CZ.CP1250`
      - Database Locale - `en_US.57372`
- DW Prerequisites (see DW documentation)
  - Certificate pro IIS (vyse pri nastaveni IIS)
  - [modsecurity](https://github.com/owasp-modsecurity/ModSecurity/releases/tag/v2.9.7)
- [DW application](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&pagePath=%2FDW%20Connectors%20(NEW)%2FDW%2FDW%20Dev%20Names%20Convention%2B%20Post%20Install&pageId=130)
- [DLL Signature](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&pagePath=%2FDW%20Connectors%20(NEW)%2FSDK%20Connectors%2FPodepisovani%20dll&pageId=454)
- ConnectorHost.exe (LTS)
- PowerShell: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine`  

# IPPS
- Licence na velke VS (ma jen Dita)
- TSP Driver (64-bit)  