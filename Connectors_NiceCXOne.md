# NICE CXOne

# **Lab Info**

- Desktop URL: https://eu1.niceincontact.com/login/  
- Login: name.surname@2ring.com  
- Pilot Number: +421233215606  
- Skill: Patrik_CIP_Customer_Service  
- Chat: https://home-e33.niceincontact.com/incontact/chatclient/chatclient.aspx?poc=d2c2417d-1b0e-41a1-aacb-69f9409f795a&bu=4603427  
- Chat Digital Engagement: https://magni.2ring.cz/CustomPages/NiceCXoneChat.html  
- Docs: https://developer.niceincontact.com/  

Do MAX se hlasit se svym mobilnim cislem a to ve tvaru +420xxxxxxxxx  

- tenant: "soitron_demo68877001",  
- tenantId: "11ec4d52-6a47-5700-ba46-0242ac110004",  


## Dokumentace  
reporty NiceCXone - https://help.nicecxone.com/content/reporting/datadownloadreports/reports/digitalengagementcdrreport.htm  


# Overeni APIs
- Jednou za cas je treba mrknout do NiceCXone dokumentace a zjisti jestli se nezvedla verze API 
https://developer.niceincontact.com/API

- Pri te prilezitosti kouknout i na news  
https://developer.niceincontact.com/WhatsNew

- A na hlavni strance jsou sepsane i nejake budouci zmeny  
https://developer.niceincontact.com/

**Overit ze u APIs, ktere pouzivame nedoslo ke zmene.**

## APIs, ktere pouzivame

- Akutalni overena verze: **v27.0**

### Data
- Agent States  
`../incontactapi/services/v27.0/agents/states` (Real-Time Data API)

- Agent Statistics  
`../incontactapi/services/v27.0/agents/performance` (Reporting API)

- Skill Statistics  
`../incontactapi/services/v27.0/skills/summary` (Reporting API)

- Skill Statistics RT  
`../incontactapi/services/v27.0/skills/activity` (Real-Time Data API)

### Parameters

- Agents  
`../incontactapi/services/v27.0/agents` (Admin API)  
`../incontactapi/services/v27.0/agents/skills` (Admin API)  

- Skills  
`../incontactapi/services/v27.0/skills` (Admin API)

- Teams  
`../incontactapi/services/v27.0/teams` (Admin API)

### Zmena Verze
Pokud doslo ke zmene verze API, tak je potreba v codu zvednout verzi a otestovat. 
`..DataObjects\Configuration\EndpointConfiguration.cs`

