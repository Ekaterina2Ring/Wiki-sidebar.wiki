# Amazon Connect

---

# Testing Instance
- url: https://2ringlbc.my.connect.aws/home  
- name: kazdy vlatni (nap. `ditap`), heslo pravdepdobne `TwoRing123-`  
- prechod do agentskeho modu -> `Agent Workspace` vpravo nahore -> nove okno  
- Phone Number: +420 800 600 683 (CZ), +421 800 601 783 (SK)  
- admin: skoro vsichni, reseno pres role (Security profile), staci se prihlasit  
- [More in Lab](./Connectors_AmazonConnect_Lab.md)  

## Stream Names
- testStreamFor2Ring_Three
- testStreamFor2Ring_Two
- testStreamFor2Ring

# Connector documentation:
- cloud connector (2Ring) - https://docs.2ring.cloud/dw-cloud/2505/connectors/amazonconnect/2505.0/architecture.html  

# AmazonConnect API

- Rest API - https://docs.aws.amazon.com/connect/latest/APIReference/API_Operations_Amazon_Connect_Service.html  
- Kinesis Stream - https://docs.aws.amazon.com/kinesis/latest/APIReference/API_Operations.html  

## User Permissions
[API Permissions](http://sbabuild05/docs/connector/amazonconnect/8.7.0/docs/installation-guide/installation-prerequisites.html#api-permissions)  
see in doc Amazon Connect - Installation Guide => Installation Prerequisites => 1.1.3. API Permissions  

Historical Metrics  
https://docs.aws.amazon.com/connect/latest/adminguide/htm-permissions.html  

Real Time Metrics  
https://docs.aws.amazon.com/connect/latest/adminguide/rtm-permissions.html  

Agent Hierarchy
https://docs.aws.amazon.com/connect/latest/adminguide/agent-hierarchy.html

Queues
https://docs.aws.amazon.com/connect/latest/adminguide/concepts-queues-standard-and-agent.html

Kinesis
https://docs.aws.amazon.com/streams/latest/dev/controlling-access.html  
https://docs.aws.amazon.com/connect/latest/adminguide/sample-agent-event-stream.html

UserAttributes
https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribeUser.html  
https://docs.aws.amazon.com/connect/latest/APIReference/API_ListUsers.html

API limity jsou per endpoint, defaultne 2 rps



# Note

> ### Cases - modul (je treba zapnout kvuli statistikam typu "case") 
> https://aws.amazon.com/connect/cases/
> Branch: `TODO/amazon_case_statistics`




