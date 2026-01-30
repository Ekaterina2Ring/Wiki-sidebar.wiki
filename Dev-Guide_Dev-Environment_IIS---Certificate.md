[[_TOC_]]

##New Certificate

#### Step 1
- Open IIS
- Double-click Server Certificates
[[/.attachments/Cert1-d762a4ec-ab5f-4cbf-b7b9-67492435217b.png|Cert1.png]]
- Select Create Certificate Request...
Common name: your pc name e.g. `dlbdolezala.soitron.as`
Organization: `2Ring`
Organization unit: `Liberec`
City/locality: `Liberec`
State/province: `CZ`
Country/region: `CZ`
- Next
[[/.attachments/Cert2-c6be19b4-22de-4a82-92bb-f735103dc6cb.png|Cert2.png]]
- Bit Lenght -> `2048`
- Next
[[/.attachments/Cert3-98b2cfb4-caf7-4894-b113-2c45d8f97cc1.png|Cert3.png]]
- Select path to export
- Finish
[[/.attachments/image-0eee2010-1a07-46fd-82fc-7d13d44ee283.png|image.png]]

#### Step 2
- Open a web browser and navigate to http://odin/certsrv/
- Login as `2Ring\Administrator`
- Select `Request a certificate`
- Select `Advanced certificate request`
- Saved Request -> copy paste certificate request from Step 1
- Certificate Template: `Web Server`
- Additional Attributes: `san:dns=dlbdolezala.soitron.as` (use your own pc name)
- Submit
[[/.attachments/image-8971199a-0df9-4c20-8cb3-e133a7119a3c.png|image.png]]
- Download certificate (DER Encoded)

#### Step 3
- Open IIS
- Double-click Server Certificates
[[/.attachments/Cert1-d762a4ec-ab5f-4cbf-b7b9-67492435217b.png|Cert1.png]]
- Select Complete Certificate Request...
File name containing...: Select certificate from Step 2
Friendly Name: e.g. `DWCert2022`
Select a certificate store for the new certificate: `Web Hosting`
[[/.attachments/Cert4-e32665b5-4b88-418a-8670-f17d8955ce64.png|Cert4.png]]

#### Step 4
- Select `Default Web Site`
- Select `Bidings...`
- Select `https`
- Select `Edit...`
- Select SSL certificate from Step 3 e.g. `DWCert2022`
- OK
[[/.attachments/Cert5-3fbc7ddb-cf53-4c01-8c7b-bd828e129200.png|Cert5.png]]
