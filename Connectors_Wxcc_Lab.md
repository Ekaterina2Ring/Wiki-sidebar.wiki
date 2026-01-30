# Lab

## Navigation
- [Wxcc-conference-test](./Lab/Wxcc-%2D-conference-test)
- [Connector-with-Lab](./Lab/Connector-with-Lab)

---

# EU Environment
Agent Desktop:  https://desktop.wxcc-eu2.cisco.com/
Po prihlaseni to vyzaduje zadat cislo. Je treba zvolit volbu `Other` a zadat svoje cislo v mezinarodnim formatu.

Pilot Numbers:  
+421 258 224 370  
+421 258 224 371  
+421 258 224 372 - skill based queue

258224370 Flow:
- Queue Menu (Prompt - Music on Hold)
  1 - BA Sales
  2 - BA Support
  3 - LBC Sales
  4 - LBC Support
- Queue Loop (Music - Music on Hold)

258224371 Flow:
- Queue Select (Prompt - Welcome to Webex)
  1 - BA Sales
  2 - BA Support
  3 - LBC Sales
  4 - LBC Support + sets global variable (CustomGlobalVariable, value "I am triggered.")
  5 - Callback prompt (goes to "Callback Type Menu")
- 30 second wait (Music - Music on Hold)
- Callback Menu (Prompt - If you would like)
  1 - Callback
  2 - Back to 5 second wait
- Callback Type Menu (Prompt - Welcome to Webex)
  1 - Callback Number = ANI
  2 - Callback Number = Custom
- Create Callback
- End call

258 224 372 Flow
- Jakmile zacne muzika (neni zadny kecani), tak dat bud 1 na pouziti Support Skillu, nebo na 2 pouziti Developers Skillu.
- Vse jde pres "SkillBasedQueue", ktera je poslana na 2Ring-LBC team.
- Developers_BooleanSkill profil ma assignuty Dita, Support_BooleanSkill profil ma Kuba.

Note: Custom cislo pro callback je treba zadat ve formatu 00420XXXXXXXXX, e.g. 00420258224371
Note: BA Queues maji v admin configu nastaveny max queue time na 10sec, takze po 10sec v queue se call automaticky ukonci. LBC maji 300sec.

**<div style="color: red;">chatovat muzete odtud:  http://sbaccapp.soitron.as/WxCC/2RingEUChat_LBC.html**</div>

## Connector Settings
API URL: https://api.wxcc-eu2.cisco.com/

### Production/Customers
Organization Id: fb1fa834-55ec-4a3f-bccc-c6d18817db9d
Client ID: C920f4174531e9991d5d8c8f35b396b693033fd9d5705096d55722f5d062e2d48

### Dev
Client ID: C7007a662c4ac51103ac37655d8c7fd3ab4bba874c10f5b46f090d2d971b066ad
Secret: 251627cd7bff86825b0ebd2dd0a9f18f489f8b4456d346ce89f474563426042d

### Modi
Destination URL: https://1a11-62-201-22-3.ngrok.io/wxcc_whl/ 
Ip Address: 192.168.254.15
Secret: 0tfsGVndOKbkUmLaZ7hB4lxESgA6MrRi9JFYHTevCWPcyXq3pI2uQz1wj58DNo


# Documentation
https://developer.webex.com/webex-contact-center/docs/webex-contact-center
https://developer.webex-cx.com/documentation/agents/v1/get-agent-activities
https://github.com/WebexSamples

# OLD (US Environment)

## WxCC API Details
WxCC API URL: ~~https://rest.cjp.cisco.com/aws/api~~
WxCC API User: ~~mbielik1@gmail.com~~
WxCC API Key: ~~knqMZ0ILhxOQPuxrxUkm0z6tE/YwYWMT~~
WxCC Tenant ID: ~~202~~

## Test Agent
Login URL: https://desktop.wxcc-us1.cisco.com
Agent: gosht84@gmail.com
Password: 9IlHjoYU1$K2
Dial Number: +1 916-306-8753

pilotne cislo: +1 408-709-2100

## Analyzer

https://analyzer-v2.wxcc-us1.cisco.com/analyzer


