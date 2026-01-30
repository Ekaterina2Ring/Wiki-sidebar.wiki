repo: https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/Licenser/branches?_a=all  
latest-package (cortana): `\\sba2rfs01\Share\2Ring\Dita\Licenser.zip`

# Develop and Install

## Prerequisities (Developer)
- Visual Studio 2022

## Publish (Developer)
1. Checkout git repo: `https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/Licenser`
1. Delete folder `Generator.WEB/publish` (if exists)
1. Publish `Generator.WEB` project in Visual Studio 2022
1. Zip folder `Generator.WEB/publish` and copy to cortana

## Install
2. Extract `Licenser.zip` folder to IIS and convert to application
1. Create folders `Licences` -> `DW`, `SF`, `CA`, `IPPS`, `Bundles` and set access for IIS users.
1. Check Products.xml file

Test functionality  

# Generate new DW License

- Open a web browser  
- Navigate to **http://odin/generator.web**  
- Select **DW**  
- Click **Next**  
- Select desired connector in the **Available connectors** section  
- Click the **---->** button  
- Type the version of the connector (e.g. 8.\*.\*) to the **Version** field  
- Type **2Ring Development** to the **Company name** field  
- Click **Full License**  
- Click the **Generate** button  

Example:    

[[/.attachments/image-87413148-5c74-45b6-a049-33765b7aa103.png|image.png]]  

## Download generated DW license

- Open a web browser  
- Navigate to **http://odin/generator.web**  
- Select **DW**  
- Click **Next**  
- Select desired connector in the **Generated Licenses** (if needed)  
- Click the license link to download it  


# Add new product to the License Generator

- RDP to **odin.2ring.cz**  
- Navigate to **C:\Program Files (x86)\Licenser**  
- Open **Products.xml** in a text editor  
- Add new product section and save  

Example:  

```XML
<Product>
  <LicenseName>2Ring DASHBOARDS &amp; WALLBOARDS - DEMO Connector</LicenseName>
  <Connector>DEMO Connector</Connector>    
  <ShortName>DEMO</ShortName>
  <Type>DW</Type>
  <Visibly>true</Visibly>    
</Product>
```