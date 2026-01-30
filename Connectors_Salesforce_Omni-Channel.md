# Setup
https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/service_presence_administrators.pdf#console_lex_service_setup_omnichannel

1. Navigate to Salesforce Setup
1. Navigate to `Omni-Channel Settings`
1. Enable `Omni-Channel`
1. Enable `Enhanced Omni-Channel Routing`
1. Enable `Status-Based Capacity Model`
1. F5
1. Navigate to `Service Channels`
1. Create a Service Channel for specific Salesforce object
   - Capacity Model = Status-based
1. Navigate to `Presence Statuses`
1. Create an Online status and assign it to the Service Channel
1. Create a Busy status
1. Navigate to `Routing Configurations`
1. Create a Routing Configurations
1. Navigate to `Queues`
1. Create a Queue
   - Assign Routing Configuration
   - Assign supported Salesforce objects
   - Assign Queue members
1. Navigate to `Profiles`
1. Assign Presence Statuses to a profile
1. Navigate to `Omni-Channel Home`
1. Select `Service Resources`
1. Create a Service Resource for each Agent (Optional)
   - Resource Type = Agent
   - Active = true
1. Navigate to `App Manager`
1. Add Omni-Channnel to an application
   - App Options = Use Omni-Channel sidebar
   - Navigation Items = Omni Supervisor

# Dev
Queries:
- List Presence State - `SELECT Fields(STANDARD) FROM ServicePresenceStatus`
- List Queue - `SELECT Fields(STANDARD) FROM QueueSobject`, `SELECT Fields(STANDARD) FROM Group WHERE Type = 'Queue'`
- List Routing Configuration - `SELECT Fields(STANDARD) FROM QueueRoutingConfig`
- List Service Channel - `SELECT Fields(STANDARD) FROM ServiceChannel`
- Agent State History - `SELECT Fields(STANDARD) FROM UserServicePresence`
- Agent Task History - `SELECT Fields(STANDARD) FROM AgentWork`
- Tasks in Queue - `SELECT Fields(STANDARD) FROM PendingServiceRouting`

Notes:
- Je mozne, ze nektere Salesforce objects nebudou existovat / available, pokud neni Omni-Channel enabled

## Presence State
Agent states... 
- `Presence State` muze byt typu `Online`, `Busy`, `Offline`.
- `Presence State` typu `Offline` existuje OOB a nelze vytvorit custom.
- `Presence State` typu `Online` / `Busy` je vzdycky custom, i.e. neexistuji OOB.
- `Presence State` typu `Online` je associovany se `Service Channel`.
- `Presence State` typu `Online` / `Busy` je associovany s `Profile` / `Permission Set`, ktery pak jsou associovany s `User`.

## Queue
- `Queue` je associovana s `Routing Configuration`.
- `Queue` ma associovane Salesforce objects, kterym muze byt assignuta, i.e. umi handlovat.
- `Queue` ma associovane `User` / `Role` / `Public Group`

## Routing Configuration
Neco jako base Queue settings.

## Service Channel
???