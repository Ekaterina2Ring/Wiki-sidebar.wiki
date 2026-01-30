If you have installed TAPI Reporting for CUCM Connector on another server than CUCM Connector follow these steps:

1. Go to server with DW installed and export rsa to xml file
`aspnet_regiis -px [containerName] [fileToExport] -pri`
2. Copy exported file to server with TAPI Reporting

3. Import rsa from file
`aspnet_regiis -pi [containerName] [fileToImport] -exp`

4. Add read permission to user on container
`aspnet_regiis -pa [containerName] [account]`

5. Copy aes.key from server with DW (default path: _C:\inetpub\wwwroot\dw_8_3\settings_) to server with TAPI Reporting

6. Copy connection string from CUCM Connector into configuration.xml in TAPI Reporting folder and remove highlighted parts 
`"ConnectionString": "`Data Source=localhost;Initial Catalog=DW_830_Cucm_CI;Integrated Security=False;User ID=DW_830_DWApplication;Password=`\"`2umon7E/C7hQZLTajNyHeSlohIsI5AKJIW4W1R4=`\""`

7. Connection string should looks like this
`<ConnectionString>Data Source=172.30.208.1;Initial Catalog=DW_830_Cucm_CI;User Id=DW_830_DWApplication;Password=2umon7E/C7hQZLTajNyHeSlohIsI5AKJIW4W1R4=</ConnectionString>`

7. Add to configuration.xml file in TAPI Reporting folder following lines
`<RsaContainerName>[containerName]</RsaContainerName>`
`<AesKeyPath>[PathToAesKey]\aes.key</AesKeyPath>`

- containerName - Name of the RSA container that was chosen when imported
- PathToAesKey- Path to aes key
