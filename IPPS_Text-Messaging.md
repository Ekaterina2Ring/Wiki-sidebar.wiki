Text messaging posila XML stranku na telefon.
V pripade IPPS posila URL na kterem to XML je, ale vyuziva funkcionalitu /CGI/Execute na telefonech.

# Postman test functionality
- Basic Authorization: cti user (ktery kontroluje zarizeni)
- Url: POST `http://[phone_ip]/CGI/Execute` (example: http://192.168.254.79/CGI/Execute to Michal HW phone)
- Body:
```
<CiscoIPPhoneText>
    <Title>Message Title</Title>
    <Prompt>Message Prompt</Prompt>
    <Text>This is the message text that will be displayed on the phone.</Text>
</CiscoIPPhoneText>
```

# Cucm Authorization 
- No Authorization
- Url: GET `http://cucm15.2ring.cz:8080/ccmcip/authenticate.jsp?UserID=testCTI&Password=***&devicename=SEP649EF3350113` 
- Response: 200
- Response Content: AUTHORIZED (success) or UN-AUTHORIZED (bad credentials)