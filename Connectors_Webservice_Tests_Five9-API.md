# Connector Settings:
- Fill Api URL, Authentification (Basic), Username and Password

[[/.attachments/image-557a4a6b-71e9-4221-b039-fdda08a71f92.png|image.png]]


# Grid Calculation Example
[[/.attachments/image-d8f7a099-47b6-4cd1-a984-63f7ec9ef5a8.png|image.png]]

Description: Call Variable Groups Grid
Metadata (formated):
```
{
   "request":{
      "methodType":"POST",
      "contentType":"xml",
      "query":"wsadmin/v13/AdminWebService",
      "body":"<env:Envelope xmlns:xsd=\"http://www.w3.org/2001/XMLSchema\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xmlns:tns=\"http://service.admin.ws.five9.com/\" xmlns:env=\"http://schemas.xmlsoap.org/soap/envelope/\" xmlns:ins0=\"http://jaxb.dev.java.net/array\"><env:Body><tns:getCallVariableGroups></tns:getCallVariableGroups></env:Body></env:Envelope>"
   },
   "rootPath":"//ns2:getCallVariableGroupsResponse/return"
}
```
Columns:
### Name
- Data Type: Text
- Metadata: `{"data": {"path": "name"}}`

### Description
- Data Type: Text
- Metadata: `{"data": {"path": "description"}}`

### Postman Example
[[/.attachments/image-caf6a3c5-53f8-46d5-b86c-664b7a6f98b5.png|image.png]]





