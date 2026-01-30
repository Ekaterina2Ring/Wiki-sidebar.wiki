# Research

## Agent Away

IsAway stav je pro Offline a Busy.  
Pokud je Agent Offline:

SELECT Id, UserId, IsCurrentState, ServicePresenceStatusId, StatusStartDate, StatusEndDate, IsAway FROM UserServicePresence WHERE IsAway = true AND (StatusEndDate != NULL OR IsCurrentState = false) ORDER BY UserId, StatusEndDate DESC

<IMG  src="https://devops.2ring.com/2Ring/7d8860b8-b595-44e5-8f7b-556599736291/_apis/wit/attachments/e742e604-4221-4c1b-adaa-652a7eaae82f?fileName=image.png"  alt="Image"/>

Seřadí výsledky podle UserId a StatusEndDate. V kodu pak stačí vytáhnout první záznam a přiřadit ho agentovi.   

Pokud je Agent Busy:

SELECT Id, UserId, IsCurrentState, ServicePresenceStatusId, StatusStartDate, StatusEndDate, IsAway FROM UserServicePresence WHERE IsCurrentState = true AND IsAway = true

<IMG  src="https://devops.2ring.com/2Ring/7d8860b8-b595-44e5-8f7b-556599736291/_apis/wit/attachments/8a527644-c9b7-4d0c-8229-bacc9df5ce2f?fileName=image.png"  alt="Image"/>

## API Limits

### Source:
1. General info: https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm
2. SOQL limits: https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_soslsoql.htm

### Short Summary 
1. 1 request muze mit maximalne 2000 rows pokud neni specifikovano jinak  
2. Soucasne muze maximalne probihat 25 requestu trvajicich 20 sekund a vic, a neomezeny pocet kratsich. (na dev verzi jen 5) Toto by se nas nemelo tykat.  
[[/.attachments/image-90ed2b95-f152-4709-b542-db991b2d4b33.png|image.png]]  
3. Denne muzeme mit 15,000 requestu v developerske verzi  
4. Pocet requestu zjistime z headeru Sforce-Limit-Info `api-usage=1/15000`  

## API Pricing

https://www.salesforce.com/eu/editions-pricing/service-cloud/?d=cta-body-promo-589

## Campaign

Note: Campaigns nesouvisi s omni-channelem, je to separatni 'feature'. Vytvorene Leads muzou byt routovany pres omni-channel agentum. Pokud by se delalo, tak to bude nejaky separatni subsystem.  

###Set up

To work with campaigns, make sure your user have `Marketing User` checked. (Setup -> Users -> Edit [your user] -> Check `Marketing User`). It is set up for system administrators by default.  

They are by-default set up. Just add them to your home panel.  
[[/.attachments/image-b9136beb-6a3d-43bf-8f2f-b5ca8d0ccce8.png|image.png]]

Campaigns tab looks like a list of campaigns (opened & closed):   
[[/.attachments/image-5bb94eb9-768e-4745-bb96-cd74039cc002.png|image.png]]

Each campaign has related Opportunity. You can also create a Contact, Lead or Case based on the Campaign. But There's no by-default relationship between them. To make them related, you need to create custom field, which cannot be covered by our connector.  
[[/.attachments/image-4d435050-cd1e-4f7b-8198-d1e5bead4959.png|image.png]].

###Our possibilities:  
1. To make a list of Campaigns with their state, number of items & others:  
Query: **SELECT FIELDS(STANDARD) FROM Campaign**

```
{
    "totalSize": 6,
    "done": true,
    "records": [
        {
            "attributes": {
                "type": "Campaign",
                "url": "/services/data/v60.0/sobjects/Campaign/701Qy00000MFihNIAT"
            },
            "Id": "701Qy00000MFihNIAT",
            "IsDeleted": false,
            "Name": "test",
            "ParentId": null,
            "Type": "Conference",
            "Status": "Completed",
            "StartDate": "2024-06-03",
            "EndDate": "2024-06-03",
            "ExpectedRevenue": 10.0,
            "BudgetedCost": 10.0,
            "ActualCost": 10.0,
            "ExpectedResponse": 0.0,
            "NumberSent": 10.0,
            "IsActive": true,
            "Description": null,
            "NumberOfLeads": 1,
            "NumberOfConvertedLeads": 0,
            "NumberOfContacts": 1,
            "NumberOfResponses": 0,
            "NumberOfOpportunities": 2,
            "NumberOfWonOpportunities": 0,
            "AmountAllOpportunities": 0.0,
            "AmountWonOpportunities": 0.0,
            "OwnerId": "005Qy000004l76zIAA",
            "CreatedDate": "2024-06-03T13:33:10.000+0000",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-04T09:30:25.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-04T09:30:25.000+0000",
            "LastActivityDate": "2024-06-03",
            "LastViewedDate": "2024-06-04T09:30:26.000+0000",
            "LastReferencedDate": "2024-06-04T09:30:26.000+0000",
            "CampaignMemberRecordTypeId": null
        },
        {
            "attributes": {
                "type": "Campaign",
                "url": "/services/data/v60.0/sobjects/Campaign/701Qy00000MGgRdIAL"
            },
            "Id": "701Qy00000MGgRdIAL",
            "IsDeleted": false,
            "Name": "test",
            "ParentId": null,
            "Type": "Conference",
            "Status": "In Progress",
            "StartDate": "2024-06-03",
            "EndDate": "2024-06-03",
            "ExpectedRevenue": 10.0,
            "BudgetedCost": 10.0,
            "ActualCost": 10.0,
            "ExpectedResponse": 0.0,
            "NumberSent": 10.0,
            "IsActive": true,
            "Description": null,
            "NumberOfLeads": 0,
            "NumberOfConvertedLeads": 0,
            "NumberOfContacts": 0,
            "NumberOfResponses": 0,
            "NumberOfOpportunities": 0,
            "NumberOfWonOpportunities": 0,
            "AmountAllOpportunities": 0.0,
            "AmountWonOpportunities": 0.0,
            "OwnerId": "005Qy000004l76zIAA",
            "CreatedDate": "2024-06-03T14:46:18.000+0000",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-03T14:46:18.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-03T14:46:18.000+0000",
            "LastActivityDate": null,
            "LastViewedDate": "2024-06-04T09:31:19.000+0000",
            "LastReferencedDate": "2024-06-04T09:31:19.000+0000",
            "CampaignMemberRecordTypeId": null
        }
    ]
}
```

2. To relate Contacts & Leads:  
Query: **SELECT FIELDS(STANDARD) FROM CampaignMember**

```
{
    "totalSize": 2,
    "done": true,
    "records": [
        {
            "attributes": {
                "type": "CampaignMember",
                "url": "/services/data/v60.0/sobjects/CampaignMember/00vQy0000003GxtIAE"
            },
            "Id": "00vQy0000003GxtIAE",
            "IsDeleted": false,
            "CampaignId": "701Qy00000MFihNIAT",
            "LeadId": "00QQy0000083cPUMAY",
            "ContactId": null,
            "Status": "Sent",
            "HasResponded": false,
            "CreatedDate": "2024-06-03T14:26:00.000+0000",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-03T14:26:00.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-03T14:26:00.000+0000",
            "FirstRespondedDate": null,
            "Salutation": "Ms.",
            "Name": "Test last name lead",
            "FirstName": null,
            "LastName": "Test last name lead",
            "Title": null,
            "Street": null,
            "City": null,
            "State": null,
            "PostalCode": null,
            "Country": null,
            "Email": null,
            "Phone": null,
            "Fax": null,
            "MobilePhone": null,
            "Description": null,
            "DoNotCall": false,
            "HasOptedOutOfEmail": false,
            "HasOptedOutOfFax": false,
            "LeadSource": null,
            "CompanyOrAccount": "Test company lead",
            "Type": "Lead",
            "LeadOrContactId": "00QQy0000083cPUMAY",
            "LeadOrContactOwnerId": "005Qy000004l76zIAA"
        },
        {
            "attributes": {
                "type": "CampaignMember",
                "url": "/services/data/v60.0/sobjects/CampaignMember/00vQy0000003H17IAE"
            },
            "Id": "00vQy0000003H17IAE",
            "IsDeleted": false,
            "CampaignId": "701Qy00000MFihNIAT",
            "LeadId": null,
            "ContactId": "003Qy000004pYa1IAE",
            "Status": "Sent",
            "HasResponded": false,
            "CreatedDate": "2024-06-03T14:45:15.000+0000",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-03T14:45:15.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-03T14:45:15.000+0000",
            "FirstRespondedDate": null,
            "Salutation": "Mr.",
            "Name": "Alex Terekhin",
            "FirstName": "Alex",
            "LastName": "Terekhin",
            "Title": null,
            "Street": null,
            "City": null,
            "State": null,
            "PostalCode": null,
            "Country": null,
            "Email": "alex.t@somemail.com",
            "Phone": "1234",
            "Fax": null,
            "MobilePhone": "89268454962",
            "Description": null,
            "DoNotCall": false,
            "HasOptedOutOfEmail": false,
            "HasOptedOutOfFax": false,
            "LeadSource": null,
            "CompanyOrAccount": null,
            "Type": "Contact",
            "LeadOrContactId": "003Qy000004pYa1IAE",
            "LeadOrContactOwnerId": "005Qy000004l76zIAA"
        }
    ]
}
```

3. To relate Opportunities & Campaigns:  
Query: **SELECT FIELDS(STANDARD) FROM Opportunity**  
or  
```
{
            "attributes": {
                "type": "Opportunity",
                "url": "/services/data/v60.0/sobjects/Opportunity/006Qy000005ti0jIAA"
            },
            "Id": "006Qy000005ti0jIAA",
            "IsDeleted": false,
            "AccountId": null,
            "IsPrivate": false,
            "Name": "Opportunity for campaign",
            "Description": null,
            "StageName": "Negotiation/Review",
            "Amount": null,
            "Probability": 90.0,
            "ExpectedRevenue": null,
            "TotalOpportunityQuantity": null,
            "CloseDate": "2024-06-03",
            "Type": null,
            "NextStep": null,
            "LeadSource": null,
            "IsClosed": false,
            "IsWon": false,
            "ForecastCategory": "Pipeline",
            "ForecastCategoryName": "Pipeline",
            "CampaignId": "701Qy00000MFihNIAT",
            "HasOpportunityLineItem": false,
            "Pricebook2Id": null,
            "OwnerId": "005Qy000004l76zIAA",
            "CreatedDate": "2024-06-03T13:34:46.000+0000",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-03T14:04:00.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-03T14:04:00.000+0000",
            "LastActivityDate": null,
            "PushCount": 0,
            "LastStageChangeDate": "2024-06-03T14:04:00.000+0000",
            "FiscalQuarter": 2,
            "FiscalYear": 2024,
            "Fiscal": "2024 2",
            "ContactId": null,
            "LastViewedDate": "2024-06-03T15:39:10.000+0000",
            "LastReferencedDate": "2024-06-03T15:39:10.000+0000",
            "HasOpenActivity": false,
            "HasOverdueTask": false,
            "LastAmountChangedHistoryId": null,
            "LastCloseDateChangedHistoryId": "008Qy000006XPNaIAO"
}
```

## Capacity

##Request
SELECT  FIELDS(STANDARD) FROM AgentWork Where Status NOT IN ('Closed', 'Unavailable', 'Canceled')

### Fields definition

\# At Capacity - Number of agents who are at capacity.
 % At Capacity - Percentage of Agents in the queue who are at capacity.
Average Capacity - Average capacity among the online and away agents in the queue.

For more: https://help.salesforce.com/s/articleView?id=sf.omnichannel_supervisor_agents_tab_fields.htm&type=5

## Calculations
1. **\# At Capacity.** Number of agents with 100% workload, that are currently online or away.  
2. **% At Capacity.** Percentage of agents that are with 100% workload, currently online or away. It takes Total number of agents (field Total) assigned to the queue (online & away state) as 100% and counts as: [\# At Capacity] / [Total] * 100  
3. **Average capacity** takes online & away agents and counts average workload between them in %. Agents don't need to be at 100% capacity for this field to count average data.


### Salesforce restrictions:
1. Routing Configuration -> New/Edit -> Size for in-Progress Work Items - should have one field defined (percentage or weight for Capacity).  
1. You can't have both set up.  
1. One Queue can be assigned to only one Routing Configuration.  
1. Capacity in Agents By Queue tab isn't calculated when work item is interruptible.  
1. You need to check Capacity Model. If you had a work item in tab-based capacity model, left the task open for the agent, and assigned this agent to status-based capacity, the workload would change, but it's capacity will be shown as 100% till the task with previous capacity model will be closed.  

### Tab-based Capacity Model  
*Tab-based* takes 100% of capacity regardless of the agent's Workload. To have next work items assigned, you need to close the work item you currently work with.

### Status-based Capacity Model  
1. is calculated based on the agent's workload. Look the table below for some calculations:

| Agent Workload | Capacity percentage | Capacity Weight | Work Size (AgentStatistics) | At Capacity, int (QueueAgentState) | At Capacity % (QueueAgentState) |
|----|------|----|----|---|-----|
| 10 | 10%  | 0  | 1  | 0 | 0%  |
| 10 | 0%   | 2  | 2  | 0 | 0%  |
| 10 | 100% | 0  | 10 | 1 | 100%|
| 10 | 0%   | 10 | 10 | 1 | 100%|

2. isn't applicable for Voice and Messaging (will always take 100%).


###To set up Capacity for work item go to:  
1. Service Setup -> Omni-Channel -> Routing Configuration.  
[[/.attachments/image-ef0054dd-5696-4d20-b8bb-af02343544c5.png|image.png]]

[[/.attachments/Screenshot%202024-05-17%20140915-bb719fe3-2fdd-4469-bf91-12e8339abb23.png|Screenshot 2024-05-17 140915.png]]  
Assigning queue to Configuration is possible in queue settings.

## Case KPIs

**Open Cases by Case Owner Name**  
`SELECT Owner.Name, COUNT(Id) FROM Case WHERE Status != 'Closed' GROUP BY Owner.Name`

Počet všech otevřených Cases pro agenta.   

**Cases Accepted Today by New Case Owner**  
1. `SELECT WorkItem.Owner.Name, COUNT(WorkItemId) FROM AgentWork WHERE Status != 'Canceled' AND AcceptDateTime = TODAY GROUP BY WorkItem.Owner.Name`

Popis:  
Po vytvoření Case je AcceptDateTime null do doby než Agent Case přijme. Pokud agent Case vrátí do Queue nebo předá na jiného agenta, Status se změní na Canceled. Při předání na druhédo agenta je Status Accepted, AcceptDateTime null do doby než druhý agent Case přijme.   

Chování:  
Case se agentovi přičítá v okamžiku kdy jej přijmul. Pokud agent již přijatý Case vrátí do Queue nebo ho předá, je Accepted o jedna menší. Tedy pokud agent dnes přijmul 2 Cases a jeden z nich vrátil zpět do Queue nebo předal na jiného agenta je výsledný počet Accepted Case pro něj 1.   

2. `SELECT UserId , COUNT(WorkItemId) FROM AgentWork WHERE AcceptDateTime = TODAY GROUP BY UserId`  
Počítá kolik Casů agent ten den přijme.

**Cases Closed Today by Case Owner**  
`SELECT Owner.Name, COUNT(Id) FROM Case WHERE ClosedDate= TODAY GROUP BY Owner.Name`

Počet všech uzavřených Cases s dneším ClosedDate pro agenta. 

## Emails

Note: Email neni entita, kterou lze routovat omni-channelem, ale entita, ktera se spojena s ostatnimy (vypada to, ze lze jenom s Case), ktere jdou. Toto znamena, ze AgentWork nema info o tom, ze se jedna o 'email' a musely by se dotahnout dotahnout data.

## Set up Emails:  
https://help.salesforce.com/s/articleView?id=sf.omnichannel_route_email_to_case.htm&type=5

###Set up email to case routing  
1. Go to Service Setup -> ADMINISTRATION -> Channels -> Email-> Email-to-Case  
2. Click `Continue` if applicable.  
3. `Edit`.  
4. In Email-to-Case Settings check `Enable Email-to-Case`,  `Set case source to email`.  
5. In On-Demand Service check `Enable on-demand service`.  
6. Click `Save`.  
7. Scroll down to see Routing Addresses tab. Click `New`.  
[[/.attachments/image-bf6171d0-99c5-46c1-8d7e-97ff0b765e0c.png|image.png]]  
8. Enter required fileds: `Routing Name`, `Email Address`. Create new email or enter the one you already have.  
9. In Task Settings check `Create Task from Email`.  
10. Set Case Owner in Case Settings.  
11. Click `Save`.  
12. Verify the Email. After verifying you'll get `Email Services Address`.  
[[/.attachments/image-31c77c96-9a3b-4be2-8c9b-51db020604c5.png|image.png]]

To test how it works, send an email from other email to the `Email Services Address`. The email will be shown in cases tab in omni-channel:  
[[/.attachments/image-86be5459-ea41-4177-9fe0-811adcd8ed47.png|image.png]]  
In omni channel this email will come as case and routed as a case.

## PresenceConfig Mapping

# PresenceConfig-User Mapping  
Tento mapping je potreba, abychom vedeli 'MaxCapacity' pro agents, ktere je potreba k vetsine vypoctum tykajici se Capacity.

Presence Configuration List - `SELECT Fields(STANDARD) FROM PresenceUserConfig`  
Presence Configuration User Map - `SELECT Fields(STANDARD) FROM PresenceUserConfigUser`  
Presence Configuration Profile Map - `SELECT Fields(STANDARD) FROM PresenceUserConfigProfile`

Presence Configuration Profile Map  
- Kazdy explicitne prirazeny Profile tu ma zaznam  
- Profile muze byt prirazeny pouze jedne Presence Configuration

[[/.attachments/image-d5484b86-e0b5-43bc-9e1c-f3b947cbeb87.png|image.png]]

Presence Configuration User Map  
- Kazdy explicitne prirazeny User tu ma zaznam  
- User muze byt prirazeny pouze jedne Presence Configuration  
- Pokud ma User associovany Profile, ktery je prirazeny jine Presence Configuration, tak User Map ma prednost

[[/.attachments/image-199815f7-2666-4c61-9a80-2eb16cea864e.png|image.png]]

Presence Configuration List  
- Kazda Presence Configuration tu ma zaznam  
- Vzdycky existuje default s DeveloperName = `default_presence_config` (nelze smazat / prejmenovat pres Web)  
- Kazdy User, ktery neni explicitne prirazeny primo nebo pres Profile, patri do default Presence Configuration

[[/.attachments/image-67b83926-de92-4836-8121-90e2bce36676.png|image.png]]

## Pub/Sub API

Pub/Sub Permissions  
https://help.salesforce.com/s/articleView?id=sf.real_time_event_monitoring_enable.htm&type=5  
https://help.salesforce.com/s/articleView?id=sf.event_monitoring_monitor_events_with_event_manager.htm&type=5  
https://help.salesforce.com/s/articleView?id=sf.consent_event_stream.htm&type=5

Real-Time Events:  
[[/.attachments/image-a8942dc0-62ec-472d-9ca1-f272d04e25ad.png|image.png]]

## Skill

##Content  
- [Set up skills](#set-up-skills)  
- [Query requests](#query-requests)

###Set up skills  
1. Enable Skill-Based routing in the Omni Channel Settings: _Service Setup -> Omni Channel -> Omni Channel Settings -> Enable Skills-Based and Direct-to-Agent Routing_  
[[/.attachments/image-28b834b7-b368-4b78-b930-a02302063bd3.png|image.png]]

1. Go to _Omni Channel -> Routing Configurations -> `Edit` existing or create a `New` Configuration. In the `Skills-Based Routing Rules` tab check `Use with Skills-Based Routing Rules` And assign skills.  
1. Go to your [Omni Channel Lightning app] and enter `Service Resource` into Quick Find box. Choose All Service Resources and click on the [name] of the service resource you have.   

[[/.attachments/image-aadaa85b-f226-4483-adf1-f1573cd61f7a.png|image.png]]

1. In the `Related` tab click `Assign Skills`. And choose your skills to bind with the Service Resource. Add `Start Date` and click `Save`.  
1. Next assign Skills to Objects. Go to _Service Setup -> Omni Channel -> Skills-Based Routing Rules
 -> New_  
6.1. Enter `Skill Mapping Set Label` and choose Object you will assign skill to. (e.g. Case) Click `Next`.

[[/.attachments/image-9c72b1a6-37b8-4b0b-a64e-3fed831b1840.png|image.png]]

6.2. Choose the field you want to assign the Skill to (e.g. `Case Type`). Click `Next`.  
6.3. Fill the `Field Value`, `Skill` and `Skill Level`.  
[[/.attachments/image-8d4ef2cc-30de-42b8-ab76-278fc399dccf.png|image.png]]

Note: If you choose to check `Additional Skill`, this skill won't be considered as required and routed to agent without skill or with lower skill.

7. Assign skills to the `Routing Configuration`: Open the Routing Configuration you want to change and in Skills tab check `Use with Skills-Based Routing Rules` and add skills.  
[[/.attachments/image-b62deae2-6a11-4e3e-8d0b-785a1733b82c.png|image.png]]

Now, when creating Case you can assign skills to it by choosing the value you set up for assigning skill.  
### Query requests

1. Collect data about all Skills: ```SELECT Id, MasterLabel FROM Skill```  
1. Map skills with users: ```SELECT Id, UserId, SkillId FROM SkillUser```  
1. Map skills with profiles: ```SELECT Id, ProfileId, SkillId FROM SkillProfile```  
1. Map skills with queue: ```SELECT Id, SkillId, RelatedRecordId FROM SkillRequirement``` Where RelatedRecordId is PendingServiceResource object

Note: you can't map queue with skills through PendingServiceResource itself:

```
SELECT 
    Id,
    CreatedDate,
    QueueId,
    Queue.QueueRoutingConfigId,
    RoutingType,
    ServiceChannelId,
    WorkItemId,
    OwnerId,
    IsDeleted,
    Name,
    CreatedById,
    LastModifiedDate,
    LastModifiedById,
    SystemModstamp,
    IsPushAttempted,
    IsPushed,
    Serial,
    LastDeclinedAgentSession,
    IsTransfer,
    RoutingModel,
    CustomRequestedDateTime,
    RoutingPriority,
    IsReadyForRouting,
    CapacityWeight,
    CapacityPercentage,
    PushTimeout,
    PreferredUserId,
    IsStatusChangeInitiated,
    IsOwnerChangeInitiated,
    DropAdditionalSkillsTimeout,
    GroupId,
    IsPreferredUserRequired,
    IsInterruptible,
    Queue.Name,
    Queue.DeveloperName,
    Queue.RelatedId,
    Queue.Type,
    Queue.Email,
    Queue.OwnerId,
    Queue.DoesSendEmailToMembers,
    Queue.DoesIncludeBosses,
    Queue.CreatedDate,
    Queue.CreatedById,
    Queue.LastModifiedDate,
    Queue.LastModifiedById,
    Queue.SystemModstamp,
    ServiceChannel.IsDeleted,
    ServiceChannel.DeveloperName,
    ServiceChannel.Language,
    ServiceChannel.MasterLabel,
    ServiceChannel.CreatedDate,
    ServiceChannel.CreatedById,
    ServiceChannel.LastModifiedDate,
    ServiceChannel.LastModifiedById,
    ServiceChannel.SystemModstamp,
    ServiceChannel.RelatedEntity,
    ServiceChannel.CapacityModel,
    ServiceChannel.StatusField,
    ServiceChannel.DoesCheckCapOnStatusChange,
    ServiceChannel.DoesCheckCapOnOwnerChange,
    ServiceChannel.DoesMinimizeWidgetOnAccept,
    ServiceChannel.HasAfterConvoWorkTimer,
    ServiceChannel.AfterConvoWorkMaxTime,
    ServiceChannel.DoesOverridePresenceAudio,
    ServiceChannel.CustomSoundId,
    ServiceChannel.SoundLength,
    ServiceChannel.HasAutoAcceptEnabled,
    ServiceChannel.HasAcwExtensionEnabled,
    ServiceChannel.AcwExtensionDuration,
    ServiceChannel.MaxExtensions,
    WorkItem.IsDeleted,
    WorkItem.MasterRecordId,
    WorkItem.CaseNumber,
    WorkItem.ContactId,
    WorkItem.AccountId,
    WorkItem.AssetId,
    WorkItem.SourceId,
    WorkItem.ParentId,
    WorkItem.SuppliedName,
    WorkItem.SuppliedEmail,
    WorkItem.SuppliedPhone,
    WorkItem.SuppliedCompany,
    WorkItem.Type,
    WorkItem.Status,
    WorkItem.Reason,
    WorkItem.Origin,
    WorkItem.Subject,
    WorkItem.Priority,
    WorkItem.Description,
    WorkItem.IsClosed,
    WorkItem.ClosedDate,
    WorkItem.IsEscalated,
    WorkItem.OwnerId,
    WorkItem.CreatedDate,
    WorkItem.CreatedById,
    WorkItem.LastModifiedDate,
    WorkItem.LastModifiedById,
    WorkItem.SystemModstamp,
    WorkItem.ContactPhone,
    WorkItem.ContactMobile,
    WorkItem.ContactEmail,
    WorkItem.ContactFax,
    WorkItem.Comments,
    WorkItem.LastViewedDate,
    WorkItem.LastReferencedDate,
    WorkItem.EngineeringReqNumber__c,
    WorkItem.SLAViolation__c,
    WorkItem.Product__c,
    WorkItem.PotentialLiability__c
FROM 
    PendingServiceRouting

```

Response: 
```
{
    "totalSize": 1,
    "done": true,
    "records": [
        {
            "attributes": {
                "type": "PendingServiceRouting",
                "url": "/services/data/v60.0/sobjects/PendingServiceRouting/0JRQy000002zOXJOA2"
            },
            "Id": "0JRQy000002zOXJOA2",
            "CreatedDate": "2024-06-06T14:35:41.000+0000",
            "QueueId": "00GQy000004nmIvMAI",
            "Queue": {
                "attributes": {
                    "type": "Group",
                    "url": "/services/data/v60.0/sobjects/Group/00GQy000004nmIvMAI"
                },
                "QueueRoutingConfigId": "0K9Qy0000001jKrKAI",
                "Name": "Case Queue",
                "DeveloperName": "Case_Queue",
                "RelatedId": null,
                "Type": "Queue",
                "Email": null,
                "OwnerId": "005Qy000004l76zIAA",
                "DoesSendEmailToMembers": false,
                "DoesIncludeBosses": true,
                "CreatedDate": "2024-05-16T07:12:19.000+0000",
                "CreatedById": "005Qy000004l76zIAA",
                "LastModifiedDate": "2024-05-20T07:41:44.000+0000",
                "LastModifiedById": "005Qy000004l76zIAA",
                "SystemModstamp": "2024-05-20T07:41:44.000+0000"
            },
            "RoutingType": "SkillsBased",
            "ServiceChannelId": "0N9Qy0000002DyrKAE",
            "WorkItemId": "500Qy00000EJy8UIAT",
            "OwnerId": "005Qy000004l78cIAA",
            "IsDeleted": false,
            "Name": "00000044",
            "CreatedById": "005Qy000004l76zIAA",
            "LastModifiedDate": "2024-06-06T14:35:42.000+0000",
            "LastModifiedById": "005Qy000004l76zIAA",
            "SystemModstamp": "2024-06-06T14:35:42.000+0000",
            "IsPushAttempted": false,
            "IsPushed": false,
            "Serial": 1,
            "LastDeclinedAgentSession": null,
            "IsTransfer": false,
            "RoutingModel": "MostAvailable",
            "CustomRequestedDateTime": null,
            "RoutingPriority": 1,
            "IsReadyForRouting": true,
            "CapacityWeight": null,
            "CapacityPercentage": 50.0,
            "PushTimeout": null,
            "PreferredUserId": null,
            "IsStatusChangeInitiated": false,
            "IsOwnerChangeInitiated": false,
            "DropAdditionalSkillsTimeout": null,
            "GroupId": "00GQy000004nmIvMAI",
            "IsPreferredUserRequired": false,
            "IsInterruptible": false,
            "ServiceChannel": {
                "attributes": {
                    "type": "ServiceChannel",
                    "url": "/services/data/v60.0/sobjects/ServiceChannel/0N9Qy0000002DyrKAE"
                },
                "IsDeleted": false,
                "DeveloperName": "Case",
                "Language": "en_US",
                "MasterLabel": "Case",
                "CreatedDate": "2024-04-24T08:33:54.000+0000",
                "CreatedById": "005Qy000004l76zIAA",
                "LastModifiedDate": "2024-05-14T08:40:14.000+0000",
                "LastModifiedById": "005Qy000004l76zIAA",
                "SystemModstamp": "2024-05-14T08:40:14.000+0000",
                "RelatedEntity": "Case",
                "CapacityModel": "StatusBased",
                "StatusField": "Case.Status",
                "DoesCheckCapOnStatusChange": false,
                "DoesCheckCapOnOwnerChange": false,
                "DoesMinimizeWidgetOnAccept": false,
                "HasAfterConvoWorkTimer": false,
                "AfterConvoWorkMaxTime": null,
                "DoesOverridePresenceAudio": false,
                "CustomSoundId": null,
                "SoundLength": null,
                "HasAutoAcceptEnabled": false,
                "HasAcwExtensionEnabled": false,
                "AcwExtensionDuration": null,
                "MaxExtensions": null
            },
            "WorkItem": {
                "attributes": {
                    "type": "Case",
                    "url": "/services/data/v60.0/sobjects/Case/500Qy00000EJy8UIAT"
                },
                "IsDeleted": false,
                "MasterRecordId": null,
                "CaseNumber": "00001063",
                "ContactId": null,
                "AccountId": null,
                "AssetId": null,
                "SourceId": null,
                "ParentId": null,
                "SuppliedName": null,
                "SuppliedEmail": null,
                "SuppliedPhone": null,
                "SuppliedCompany": null,
                "Type": "Mechanical",
                "Status": "New",
                "Reason": null,
                "Origin": "Web",
                "Subject": null,
                "Priority": "Medium",
                "Description": null,
                "IsClosed": false,
                "ClosedDate": null,
                "IsEscalated": false,
                "OwnerId": "00GQy000004nmIvMAI",
                "CreatedDate": "2024-06-05T15:42:47.000+0000",
                "CreatedById": "005Qy000004l76zIAA",
                "LastModifiedDate": "2024-06-06T14:35:41.000+0000",
                "LastModifiedById": "005Qy000004l76zIAA",
                "SystemModstamp": "2024-06-06T14:35:41.000+0000",
                "ContactPhone": null,
                "ContactMobile": null,
                "ContactEmail": null,
                "ContactFax": null,
                "Comments": null,
                "LastViewedDate": "2024-06-07T09:07:42.000+0000",
                "LastReferencedDate": "2024-06-07T09:07:42.000+0000",
                "EngineeringReqNumber__c": null,
                "SLAViolation__c": null,
                "Product__c": null,
                "PotentialLiability__c": null
            }
        }
    ]
}
```

