- [Create a **Virtual Machine**](/Zero%2DCurrent-Docs/Guides/Virtual-Machines/Thor#creating-a-virtual-machine)
- [Install **Windows Server 2012 R2**](/Zero%2DCurrent-Docs/Guides/Virtual-Machines/Installing-Windows-Server-2012-R2)
- [Enable RDP](/Zero%2DCurrent-Docs/Guides/Virtual-Machines/Enabling-RDP) (optional)
- [Connect the server to the 2ring.cz domain](/Zero%2DCurrent-Docs/Guides/Virtual-Machines/Connecting-to-a-Domain) (optional)
- Install Windows Updates (repeat until no updates can be found)
- [Server Roles](/IPPS/Development-Environment#server-roles)
- [.NET Framework 4.8](/IPPS/Development-Environment#.net-framework-4.8)
- [SQL Server 2017 Express](/IPPS/Development-Environment#sql-server-2017-express)
- [SQL Management Studio](/IPPS/Development-Environment#sql-management-studio)
- [SQL Server Configuration](/IPPS/Development-Environment#sql-server-configuration)
- [SQL Server Firewall Exception](/IPPS/Development-Environment#sql-server-firewall-exception)
- [Remote File Access](/IPPS/Development-Environment#remote-file-access)
- [Visual Studio 2019](/IPPS/Development-Environment#visual-studio-2019)
- [WiX Toolset](/IPPS/Development-Environment#wix-toolset)
- [W Drive](/IPPS/Development-Environment#w-drive) (optional, no need for IPPS anymore)
- Install Windows Updates
- SSH Keys
- [Clone Solution](/IPPS/Development-Environment#clone-solution)
- Create Application Users on CUCM
- [TSP Driver](/IPPS/Development-Environment#tsp-driver)
- [IPPS Database](/IPPS/Development-Environment#ipps-database)
- [Basic Configuration](/IPPS/Development-Environment#basic-configuration)


# Server Roles

- RDP to the server
- Open **Server Manager**
- Click **Add roles and features**
[[/.attachments/image-aef965f4-2c51-4a2c-8d28-28fb2aca71d1.png|image.png]]
- Click **Next**
[[/.attachments/image-6fd1466a-ea4d-409b-81ad-fb362814fab4.png|image.png]]
- Click **Next**
[[/.attachments/image-8f59bb37-5f9c-4c3f-b196-985205cc15ff.png|image.png]]
- Click **Next**
[[/.attachments/image-398f79d9-eee1-463e-acbd-db9373d858f7.png|image.png]]
- Check **Web Server (IIS)**
[[/.attachments/image-6e2c5572-f05a-4071-9b33-ec65b5b865b3.png|image.png]]
- Click **Add Features**
[[/.attachments/image-fc77da65-25df-46e1-9ca6-ea351e4cccc1.png|image.png]]
- Click **Next**
- Expand **.NET Framework 3.5 Features**
- Check **.NET Framework 3.5 (includes .NET 2.0 and 3.0)**
- Expand **.NET Framework 4.5 Features**
- Expand **WCF Services**
- Check **HTTP Activation**
[[/.attachments/image-d44e51b1-cc5e-40da-a56b-c24ea2e11c8e.png|image.png]]
- Click **Add Features**
[[/.attachments/image-505354a5-4685-43a3-8a04-6e8bc7576421.png|image.png]]
- Click **Next**
- Click **Next**
[[/.attachments/image-eca8c350-edcc-4847-b40e-33347188a945.png|image.png]]
- Click **Next**
[[/.attachments/image-7d71ffca-10fe-4c09-b0ff-e1be379176e6.png|image.png]]
- Click **Specify an alternate source path**
[[/.attachments/image-8ffac9ac-5398-4888-a073-818679a29cd3.png|image.png]]
- Type **D:\sources\sxs** into the **Path** field
- Click **OK**
[[/.attachments/image-386a0e5f-a3f5-454a-a110-2d1f6d91da9b.png|image.png]]
- Click **Install**
[[/.attachments/image-dd245321-b17c-428a-aae7-5914a7c71be4.png|image.png]]
- Wait for the installation to finish
- Click **Close**
[[/.attachments/image-ba7de177-e2e4-4dac-ba79-ba5f44b03b49.png|image.png]]

# .NET Framework 4.8

- Download .NET Framework 4.8 Developer Pack (https://dotnet.microsoft.com/download/dotnet-framework/net48)
- Run the installer
- Check **I agree to the license terms and conditions**
- Click **Install**
[[/.attachments/image-8eb1a194-9278-4486-bf00-80f95546b335.png|image.png]]
- Wait for the installation to finish
- Click **Close**
[[/.attachments/image-8fb8048e-5eba-4bf1-a055-044c158ed4bc.png|image.png]]

# SQL Server 2017 Express

- Download SQL Server 2017 Express (https://www.microsoft.com/en-us/download/details.aspx?id=55994)
- Run the installer
- Click **Custom**
[[/.attachments/image-f92f0121-c0ca-4e6d-b4ec-18abcbbcc8db.png|image.png]]
- Change the **Media Location** path (if needed)
- Click **Install**
[[/.attachments/image-c5a11b91-9f6b-433c-8618-0c65eaf6f36c.png|image.png]]
- Wait for the download to finish
- Click **New SQL Server stand-alone installation or add features to an existing installation**
[[/.attachments/image-eb4b45c7-9ea0-4a66-8504-863691e67012.png|image.png]]
- Check **I accept the license terms**
- Click **Next**
[[/.attachments/image-fcd68685-6388-4d6d-9589-1a9f1c811137.png|image.png]]
- Check **Use Microsoft Update to check for updates**
- Click **Next**
[[/.attachments/image-b7f902c9-d484-47e0-92df-dd406d466ef6.png|image.png]]
- Click **Next**
[[/.attachments/image-2a21c135-f3ca-4998-8dd4-7d4f93b5f8f1.png|image.png]]
- Uncheck **SQL Server Replication**
- Uncheck **Machine Learning Services (In-Database)**
- Uncheck **Full-Text and Semantic Extractions for Search**
- Click **Next**
[[/.attachments/image-a18f0a62-d489-4d69-a69b-66b7b9aa5af9.png|image.png]]
- Click **Next**
[[/.attachments/image-b5a3659b-d529-4366-8041-f1a0e76ac71d.png|image.png]]
- Change **Startup Type** for **SQL Server Browser** to **Automatic**
- Switch tab to **Collation**
[[/.attachments/image-ddd2b74a-a3de-40b7-b2e4-ca914205a6b4.png|image.png]]
- Click **Customize...**
[[/.attachments/image-f4f6994e-ae68-4766-a033-06ea2bf17271.png|image.png]]
- Select **SQL_Latin1_General_CP1250_CI_AS**
- Click **OK**
[[/.attachments/image-6c477daa-5a95-4f81-b173-c2a436aada31.png|image.png]]
- Click **Next**
[[/.attachments/image-f17ceba7-870e-4882-b531-3528a563a0cd.png|image.png]]
- Select **Mixed Mode (SQL Server authentication and Windows authentication)** for **Authentication Mode**
- Type **ring2Admin** for the **Password**
- Click **Next**
[[/.attachments/image-0fb926ff-8009-48d6-bd83-bc6935f52f78.png|image.png]]
- Wait for the installation to finish
- Click **Close**
[[/.attachments/image-a003dcc3-0d92-4c65-b354-c135d7825cc2.png|image.png]]

# SQL Management Studio

- Download SQL Management Studio (https://docs.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms?view=sql-server-ver15)
- Run the installer
- Change the **Location** path (if needed)
- Click **Install**
[[/.attachments/image-802164a2-3647-48c1-b961-61aaa0718d45.png|image.png]]
- Wait for the installation to finish
- Click **Restart**
[[/.attachments/image-72c87c23-1149-4af6-bc1e-41c1b546c8b2.png|image.png]]

# SQL Server Configuration

- Open **SQL Server Configuration Manager**
- Expand **SQL Server Network Configuration**
- Click on **Protocols for MSSQLSERVER**
[[/.attachments/image-5af0e491-bd63-4c45-ad81-424c49fd4d8d.png|image.png]]
- Right-click on **Named Pipes**
- Click **Enable**
[[/.attachments/image-3bc65793-5399-4616-9b59-20f7d96f5ff2.png|image.png]]
- Click **OK**
[[/.attachments/image-6ea3ae07-618b-4d64-8107-e082a2d29e33.png|image.png]]
- Right-click on **TCP/IP**
- Click **Enable**
[[/.attachments/image-f54ebafc-db61-4ae1-835e-4bb0ff607137.png|image.png]]
- Click **OK**
[[/.attachments/image-6ea3ae07-618b-4d64-8107-e082a2d29e33.png|image.png]]
- Click on **SQL Server Services**
- Right-click on **SQL Server (MSSQLSERVER)**
- Click **Restart**
[[/.attachments/image-13d3fe2f-c709-4d1b-9e67-9e435cc5b29f.png|image.png]]

# SQL Server Firewall Exception

- Open **Control Panel**
- Click **Windows Firewall**
[[/.attachments/image-3eb48b4e-14f3-4b20-85ec-bed7e26ec2f5.png|image.png]]
- Click **Advanced settings**
[[/.attachments/image-7d3755af-13ac-4cc9-9547-c8cf256a46b5.png|image.png]]
- Navigate to **Inbound Rules**
- Click **New Rule...**
[[/.attachments/image-e84dc14e-86d7-4327-9a64-2906947bcc43.png|image.png]]
- Select **Port**
- Click **Next**
[[/.attachments/image-93e3dac3-c579-4fa7-9873-df8b8935e4d2.png|image.png]]
- Type **1433** into the **Specific local ports**
- Click **Next**
[[/.attachments/image-37ff352d-d6cd-4f68-8442-e411f833172c.png|image.png]]
- Click **Next**
[[/.attachments/image-907325d8-0e97-4065-8b4f-d96c0c2c8202.png|image.png]]
- Click **Next**
[[/.attachments/image-b37a68c9-c358-418b-a23a-17d5555173a6.png|image.png]]
- Type **SQL Server** into the **Name** field
- Click **Finish**
[[/.attachments/image-27e58411-cca0-47c0-be81-c4bd125f088e.png|image.png]]

# Remote File Access

- Open **Control Panel**
- Click **Windows Firewall**
[[/.attachments/image-3eb48b4e-14f3-4b20-85ec-bed7e26ec2f5.png|image.png]]
- Click **Advanced settings**
[[/.attachments/image-7d3755af-13ac-4cc9-9547-c8cf256a46b5.png|image.png]]
- Navigate to **Inbound Rules**
- Right-click on **File and Printer Sharing (SMB-In)**
- Click **Enable Rule**
[[/.attachments/image-80ed724e-083b-477b-94cf-20d8beba2acd.png|image.png]]

# Visual Studio 2019

- Download Visual Studio (https://my.visualstudio.com/Benefits)
- Run the installer
- Click **Continue**
[[/.attachments/image-2151a7f3-fba8-458c-a964-436390c40aad.png|image.png]]
- Change the **Location** path (if needed)
- Check **ASP.NET and web development** under **Web & Cloud**
- Check **.NET desktop Development** under **Desktop & Mobile**
[[/.attachments/image-3f7f2443-80dc-4754-996b-13504af98687.png|image.png]]
- Check **.NET Core cross-platform development**
[[/.attachments/image-1d6c995d-cc83-4a6b-9278-21254b259aae.png|image.png]]
- Switch tab to **Individual components**
- Search for **Git for Windows**
- Check **Git for Windows**
[[/.attachments/image-dbebeea0-9179-4492-bd3d-f1a5e50994ae.png|image.png]]
- Search for **Communication**
- Check **Windows Communication Foundation**
- Click **Install**
[[/.attachments/image-081c0935-8e88-4736-95d8-0ce66bd3afd9.png|image.png]]
- Wait for the installation to finish
- Click **Sign in**
[[/.attachments/image-43ec852d-cb77-48ce-80a8-ca4a8ed9e7cc.png|image.png]]
- Sign in with your **Soitron** account
[[/.attachments/image-52f83389-e704-4790-934d-154c8bfbb8ce.png|image.png]]

# WiX Toolset

- Download WiX Toolset (https://wixtoolset.org/releases/)
- Run the installer
- Click **Install**
[[/.attachments/image-7dc1d586-7753-4eb2-a81a-0c3a290f02f0.png|image.png]]
- Wait for the installation to finish
- Click **Exit**
- Open **Visual Studio**
- Click **Continue without code**
[[/.attachments/image-60982295-f359-4774-a81a-d6710fbd12ea.png|image.png]]
- Navigate to **Extensions** -> **Manage Extensions**
[[/.attachments/image-1206e3b0-7db3-447b-a453-025a13526cc5.png|image.png]]
- Search for **wix**
- Download **Wix Toolset Visual Studio 2019 Extension**
[[/.attachments/image-7e1e1460-3184-4f5d-bd33-9c2fa579081e.png|image.png]]
- Close **Visual Studio**
- Wait for **VSIX Installer** to open
- Click **Modify**
[[/.attachments/image-54a7757d-7b3b-473a-9137-f15e70c3d8c9.png|image.png]]
- Wait for the installation to finish
- Click **Close**
[[/.attachments/image-55cea8e8-8dbb-4549-ad38-b07c97464916.png|image.png]]

# W Drive (optional, no need for IPPS anymore)

- Open **This PC**
- Navigate to **Computer** -> **Map network drive**
[[/.attachments/image-73d7e145-aa23-4dfe-8471-2969cc9de04b.png|image.png]]
- Set **Drive** to **W:**
- Type **\\\odin\W** into the **Folder** field
- Check **Connect using different credentials**
- Click **Finish**
[[/.attachments/image-10248025-1408-48e6-9784-63a266917029.png|image.png]]
- Enter **2Ring\Administrator** credentials
- Click **OK**
[[/.attachments/image-ca17f824-15ba-4f6a-a537-003d01225b94.png|image.png]]

# Clone Solution

- Open **Visual Studio**
- Select **Clone a repository**
[[/.attachments/image-0fc7c5ce-1a84-4943-89c3-6961f25f7894.png|image.png]]
- Type **ssh://devops.2ring.com:22/2Ring/!ProductBacklog-LBC/_git/Ipps** into the **Repository location**
- Change the **Local path** (if needed)
- Click **Clone**
[[/.attachments/image-f0584239-d37b-4f66-8444-1070bd311294.png|image.png]]
- Wait for the cloning to finish
- Navigate to **Build** -> **Rebuild Solution**
[[/.attachments/image-9499d5de-eeee-40f2-a4d0-7ad0f17a9e93.png|image.png]]

# TSP Driver

- Open a web browser
- Navigate to https://cucm12.2ring.cz/ccmadmin/pluginsFindList.do
- Login as **cucmadmin**
- Click **Find**
[[/.attachments/image-64d775f1-c24a-411d-b315-50fb2b96ffbb.png|image.png]]
- Download **Cisco TAPI 64-bit Client**
[[/.attachments/image-bc8e49e4-6dc6-4578-b830-09ccf073b7ca.png|image.png]]
- Run the installer
- Set the number of instances to **4**
- Change the **Destination Folder** path (if needed)
- Click **Next**
[[/.attachments/image-73de6adb-659e-4fde-a412-ba6f30e07213.png|image.png]]
- Select **Use the following Credentials**
- Fill in the credentials of your **CTI application user**
- Type **cucm12.2ring.cz** into the **CTI Manager 1** field
- Set the **Address Type** to **HostName**
- Click **Next**
[[/.attachments/image-2a85ddd4-91a9-47b7-9169-8ec73af28fe2.png|image.png]]
- Repeat the last five steps 3 more times
[[/.attachments/image-55066d62-460c-43ae-bcff-d6209403cae8.png|image.png]]
- Click **Next**
- Wait for the installation to finish
- Uncheck **View CiscoTSPReadme**
- Click **Finish**
[[/.attachments/image-917762f0-c2b9-4bab-b9b3-0183a7d67c95.png|image.png]]
- Click **Yes**
[[/.attachments/image-24ad8166-0009-413f-bf28-abebe7ed9697.png|image.png]]

# IPPS Database
## From Package
- Open **File Explorer**
- Navigate to **\\\cortana\Distributions\IPPS**
- Copy the latest IPPS full package
[[/.attachments/image-ec9b4664-b382-43d2-a3ea-113714a3ce90.png|image.png]]
- Extract the package
- Navigate to **\Setup\Ipps_Database**
- Run the database installer

## From Solution
- Rebuild Web solution with 'Release' configuration
- Navigate to **\Ipps\Web\WiXDatabaseInstaller\bin\Release**
- Run the database installer

## Database Install
- Click **Next**
[[/.attachments/image-0d8b008e-6e3c-42f0-86ce-e8e4a5189728.png|image.png]]
- Type the SQL address into the **SQL Server Name** field
- Select **SQL Authentication** and enter the **sa** credentials or use Windows Authetification
- Click **Next**
[[/.attachments/image-8d7677c7-d052-462b-810c-f47085905e57.png|image.png]]
- Type secure password for the **password** (generate from some tool)
- Click **Next**
[[/.attachments/image-b4dd1d86-7439-46d8-8e82-6dabce36850c.png|image.png]]
- Click **Install**
[[/.attachments/image-148d2991-ac6f-47da-ae4e-61ac232e5810.png|image.png]]
- Wait for the installation to finish
- Click **Finish**
[[/.attachments/image-003745c5-1d80-417b-a6a1-e0f89dae3e12.png|image.png]]

## Database PostInstall
- Navigate to **\Ipps\Publish\Tools\**
- Run `PasswordEncoder.exe` and crypt password for database user
- Go to the **IIS Manager** and choose **Configuration Editor** in **Default Web Site\2ring**
[[/.attachments/image-c0595cc9-8589-4ade-987c-0cd9109126e2.png|image.png]]
- Choose **appSettings** and change **DBUserPassword** value
[[/.attachments/image-7347c54d-171d-4825-b940-7134045f2075.png|image.png]]
- Open project **\Ipps\Tools\AfterInstallUtils** in Visual Studio
- Start **Debug**
- Fill database informations
- Fill Aministrator password and click to **Set Password**
[[/.attachments/image-0d1a6be7-0df0-443e-a622-3d60461c3d1a.png|image.png]]
- Choose **CISCO** checkbox and click to **Set Environment**
- stop **Debug**

# Basic Configuration

- Open a web browser
- Navigate to **http://localhost/2ring/ipps**
- Check **Do not show this screen next time**
- Click **OK**
[[/.attachments/image-e46a572d-4f99-4477-8d55-2806b517db6b.png|image.png]]
- Navigate to **repository\Web**
- Create **License** folder
[[/.attachments/image-4e85228c-7251-4d9a-b0d6-51b32c102817.png|image.png]]
- Click **Select File**
- Select valid **IPPS License**
- Click **Submit**
[[/.attachments/image-d85956c5-9891-447e-88f0-3d78cc631d44.png|image.png]]
- Click **Login**
[[/.attachments/image-2a733c0a-1ad7-45d9-884c-c23b6e552b62.png|image.png]]
- Enter admin credentials
- Click **Submit**
[[/.attachments/image-6056424d-10f6-4519-9118-2f1a5d70afd3.png|image.png]]
- Navigate to **Administration** -> **Preferences**
[[/.attachments/image-d2775952-05bd-4e3c-843a-d0b488ff42c3.png|image.png]]
- Navigate to **Gateway** -> **CUCM Options**
[[/.attachments/image-616d9dca-d29e-424b-91a1-3f509516b658.png|image.png]]
- Click **Edit**
[[/.attachments/image-7e814e9f-c5a6-4915-858a-66e21a1d7ed5.png|image.png]]
- Type **https://cucm12.2ring.cz:8443/axl/** into the **Administrative API URL Address** field
- Type the name of your **AXL application user** into the **User Name for Access to Administrative API** field
- Type the password of your **AXL application user** into the **Password for Access to Administrative API** field
- Type **updateLine** into the **AXL SOAP Action Header Value** field
- Type **http://www.cisco.com/AXL/API/12.0** into the **AXL xmlns Value** field
- Type **https://cucm12.2ring.cz:8443/realtimeservice/services/RisPort** into the **Serviceability API URL Address** field
- Type the name of your **AXL application user** into the **User Name for Access to Serviceability API** field
- Type the password of your **AXL application user** into the **Password for Access to Serviceability API** field
- Type the name of your **CTI application user** into the **User Name for Access to Phones** field
- Type the password of your **CTI application user** into the **Password for Access to Phones** field
- Click **Submit**
[[/.attachments/image-8f1117ed-da95-49fb-8382-3339eacfb6a5.png|image.png]]
- Navigate to **View** -> **Users**
[[/.attachments/image-066265f9-4eec-4ef7-8bfe-1cb1c0f260b0.png|image.png]]
- Click **Update Users and Associated Devices**
[[/.attachments/image-ecc59aee-bead-41e9-b878-36c12d8d882f.png|image.png]]