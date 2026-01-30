Note: This guide is specific to the 2Ring LBC environment as of 6/29/2020  
Note: It is possible the guide might be missing some steps or that some steps are not needed as it is a product of a recollection of trial and error  

[[_TOC_]]

# Global Configuration
Global configuration is something that has to be configured only once, e.g. when a new CUCM is installed.  

## DNS SRV Record
Jabber uses SRV records to automatically find Cisco servers. This is theoretically not needed, but it improves QoL as you can leave Jabber Settings to Automatic and it will find the correct CUCM server.  

- RDP to **odin.2ring.cz**  
- Open the DNS Manager  
- Navigate to **ODIN** -> **Forward Lookup Zones**  
- Right click on **2RING.CZ** and select **Other New Records...**  
- Select **Service Location (SRV)** from the list  
- Click **Create Record...**  
- Fill out the following:  
  - Domain: **2RING.CZ**
  - Service: **_cisco-uds**
  - Protocol: **_tcp**
  - Priority: **0**
  - Weight: **10**
  - Port Number: **8443**
  - Host offering this service: **cucm12.2ring.cz**

&ensp;&ensp;&ensp;&ensp;&ensp; [[/.attachments/image-4cb40d89-64e1-47f4-99dc-3972d456f2dc.png|image.png]]  

- Click **OK**  
- Click **Done**  

## Jabber Configuration File
There are multiple ways of setting up the default Jabber configuration file, this one utilizes CUCM TFTP server.  

- Create a new text file  
- Type in the following:  

```XML
<?xml version="1.0" encoding="utf-8"?>
<config version="1.0">
  <Phone>
    <CcmcipServer1>cucm12.2ring.cz</CcmcipServer1>
    <CtiServer1>cucm12.2ring.cz</CtiServer1>
    <TftpServer1>cucm12.2ring.cz</TftpServer1>
  </Phone>
  <Policies>
  </Policies>
</config>
```

- Save the file as **jabber-config.xml**  
- Open a web browser  
- Navigate to **https://cucm12.2ring.cz/cmplatform/**  
- Login as **cucmplatform**  
- Navigate to **Software Upgrades** -> **TFTP File Management**  
- Click **Upload File**  
- Click **Choose File**  
- Select **jabber-config.xml**  
- Click **Upload File**  
- Navigate to **https://cucm12.2ring.cz/ccmservice/**  
- Login as **cucmadmin**  
- Navigate to **Tools** -> **Control Center - Feature Services**  
- Click on **Cisco Tftp** in the **CM Services** section  
- Click **Restart**  

## UC Service (CTI)
- Open a web browser  
- Navigate to **https://cucm12.2ring.cz/ccmadmin/**  
- Login as **cucmadmin**  
- Navigate to **User Management** -> **User Settings** -> **UC Service**  
- Click **Add New**  
- Select **CTI**  
- Click **Next**  
- Fill out the following:  
  - Name: **CUCM**
  - Description: **CUCM12**
  - Host Name/IP Address: **cucm12.2ring.cz**
  - Port: **2748**

&ensp;&ensp;&ensp;&ensp;&ensp; [[/.attachments/image-8c70136c-0c90-45bd-84b5-e801a6559d48.png|image.png]]  

- Click **Save**  

## Service Profile
- Open a web browser  
- Navigate to **https://cucm12.2ring.cz/ccmadmin/**  
- Login as **cucmadmin**  
- Navigate to **User Management** -> **User Settings** -> **Service Profile**  
- Click **Add New**  
- Fill out the following:  
  - Service Profile Information
    - Name: **Default Service Profile**
    - Description: **Default Service Profile**
    - Make this the default service profile for the system: **Checked**
  - CTI Profile
    - Primary: **CUCM**

&ensp;&ensp;&ensp;&ensp;&ensp; [[/.attachments/image-8d3bc203-a6e9-481b-9fe2-0ec50a97d655.png|image.png]]  

- Click **Save**  

# Non-Global Configuration
Non-Global configuration is something that has to be performed for every new Jabber device.

## Device (Jabber) Configuration
- Open a web browser
- Navigate to **https://cucm12.2ring.cz/ccmadmin/**
- Login as **cucmadmin**
- Navigate to **Device** -> **Phone**
- Click **Add New**
- Select **Cisco Unified Client Services Framework**
- Click **Next**
- Fill out the following:
  - Device Information
    - Device Name: **CSF[Username]** or **CSF[Name]** (e.g. **CSFjirid** or **CSFJirka**)
    - Description: **Jabber - [Name]** (e.g. **Jabber - Jirka**)
    - Device Pool: **Default**
    - Phone Button Template: **Standard Client Services Framework**
    - Calling Search Space: **2Ring - LAB**
    - Built In Bridge: **On**
    - Owner User ID: **[Username]** (e.g. **jirid**)
  - Protocol Specific Information
    - Device Security Profile: **Cisco Unified Client Services Framework - Standard SIP Non-Secure Profile**
    - SIP Profile: **Standard SIP Profile**

&ensp;&ensp;&ensp;&ensp;&ensp; [[/.attachments/image-0def56e1-56de-4995-998f-167f193cc9e8.png|image.png]] 

- Click **Save**
- Click **Line [1] - Add a new DN** hyperlink in the **Association** section
- Fill out the following:
  - Directory Number Information
    - Directory Number: **2[MainNumber]** (e.g. **263**)
    - Route Partition: **2Ring - LAB**
    - Description: **Jabber - [Name]** (e.g. **Jabber - Jirka**)
  - Directory Number Settings
    - Calling Search Space: **2Ring - LAB**

&ensp;&ensp;&ensp;&ensp;&ensp; [[/.attachments/image-4a9dec99-72d7-45d2-83d0-d3b6b624dfe0.png|image.png]]

- Click **Save**
- Navigate to **User Management** -> **End User**
- Click **Find**
- Click on your username
- Click the **Device Association** button in the **Device Information** section
- Click **Find**
- Click the checkbox next to your Jabber device
- Click **Save Selected/Changes**
- Click **Save**

## End User Configuration
- Open a web browser
- Navigate to **https://cucm12.2ring.cz/ccmadmin/**
- Login as **cucmadmin**
- Navigate to **User Management** -> **End User**
- Click **Find**
- Click on your username
- Check **Home Cluster** under **Service Settings**
- Check **Enable User for Unified CM IM and Presence** under **Service Settings**
- Click the **Add to Access Control Group** button in the **Permissions Information** section
- Click **Find**
- Click the checkbox next to **Standard CCM End Users**
- Click **Add Selected**
- Click **Save**

# Other
Everything, that does not fit in Global or Non-Global Configuration.

## Login to Jabber
- Start Jabber
- Type in **[Username]@2ring.cz** (e.g. **jirid@2ring.cz**)
- Click **Continue**

&ensp;&ensp; [[/.attachments/image-90895bc1-7f97-44e5-bc60-da4184b842f0.png|image.png]]

- Type in your password
- Click **Sign In**

&ensp;&ensp; [[/.attachments/image-902eae38-3205-4987-8c51-284edf9b41e7.png|image.png]]

## Clean Uninstall

- Uninstall Jabber
- Delete **Cisco Jabber** folder in **C:\Program Files (x86)\Cisco Systems**
- Delete **Cisco Jabber** folder in **C:\ProgramData\Cisco Systems**
- Delete **Jabber** folder in **C:\Users\\[User]\AppData\Local\Cisco\Unified Communications**
- Delete **JabberWerxCPP** folder in **C:\Users\\[User]\AppData\Roaming**
- Delete **Jabber** folder in **C:\Users\\[User]\AppData\Roaming\Cisco\Unified Communications**

# Troubleshooting
## Jabber Diagnostics Page
- Open Jabber
- Press CTRL + SHIFT + D
## Jabber Logs
- Open Jabber Diagnostics Page
- Click **Generate Problem Report**
- Fill out the required fields (can type in whatever you want)

&ensp;&ensp; [[/.attachments/image-12399957-7b8e-42ef-9df3-ad74439dd356.png|image.png]]

- Click **Save**
- Select a location to save the logs
- Click **Save**

## Missing `Advanced Settings` (Dita issue)
- Uninstall Jabber
- Clear Jabber cache Local/Roaming both from Appdata folder
- Go to c:\ProgramData\CiscoSystems and delete Jabber folder
- Reboot system
- Install as Administrator from command line `msiexec.exe /i CiscoJabberSetup.msi CLEAR=1 UPN_DISCOVERY_ENABLED=false`
- DON'T RUN after installation
- Run as Administrator


