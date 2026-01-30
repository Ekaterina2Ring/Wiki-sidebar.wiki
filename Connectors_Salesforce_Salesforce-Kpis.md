*Agent State*
Grid:
- AgentId
- Agent State (Available - Chat, Available - Case, Busy, OnBreak, Offline, ...)
- StateSince (datetime, kdy doslo ke zmene stavu)
- Duration (utcnow - stateSince)

KPIs:
***AgentState_InState*** 
pocet agentu v konkretnim stavu 
parametry: State (Status),  Agents, Queues
funkce: Count (AgentId)

***AgentState_TotalDuration***
total duration 
parametry: State (Status),  Agents, Queues
funkce: SUM(utcNow - StateSince)

=> z techto dvou KPI lze vytvorit ruzne Average/Rate podle potreby

---
**Agent Work KPIs**
Agent Work je prirazeny "task" - chat/email/case, ktery prijde agentovi k vyrizeni

***AgentWork_InState*** nebo AgentWork_Count (nemusi byt jen state v parametrech, muze byt pocet pres fronty nebo agenty)
pocet tasku
parametry: jako grid
funkce: count (WorkItemId)


2. **AGENT_WORK_AVERAGE_HANDLE_TIME**:
   Průměrná hodnota HandleTime
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "HandleTime"
   "aggregationFunction": "Average"

7. **AGENT_WORK_TOTAL_HANDLE_TIME**:
   Součet HandleTime všech úkolů
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "HandleTime"
   "aggregationFunction": "Sum"

7. **AGENT_WORK_MAX_HANDLE_TIME**:
   Součet HandleTime všech úkolů
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "HandleTime"
   "aggregationFunction": "MAX"

4. **AGENT_WORK_AVERAGE_SPEED_TO_ANSWER**:
   Průměrná hodnota SpeedToAnswer
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "SpeedToAnswer"
   "aggregationFunction": "Average"

4. **AGENT_WORK_MAX_SPEED_TO_ANSWER**:
   Průměrná hodnota SpeedToAnswer
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "SpeedToAnswer"
   "aggregationFunction": "MAX"


Otazky/Poznamky:
Chceme KPI "Average" nebo KPI "Total"?
SPEED_TO_ANSWER je InQueue statistika (AcceptedTime - RequestedTime)
casova posloupnost je: Requested Time (In Queue?) -> AssignedTime (Reserved) -> AcceptedTime (Handled)

Navrh na novy sloupec + KPI (Total, Max, Avg): ReservedTime (AcceptedTime - AssignedTime)

---
**LEADS KPIs**

Grid + KPI: pridani parametru:
- LeadSource (enum), 
- Company? (enum, text?), 
- IsPriorityRecord (bool)
- MinAnnualRevenue (number) 
- MaxAnnualRevenue (number)

casovy udaj, ovsem jakou formou - today, this month, this year, less 30 days, more 30 days, ... ? podle Salesforce (nejake moznosti tam jsou)

1. **LEADS_TOTAL_COUNT**:
   Celkový počet leadů
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "LeadId"
   "aggregationFunction": "Count"
   parametry: LeadStatus (from grid), Owner (from grid), LeadSource, IsPriorityRecord, ...

1. **Leads_Total_AnnualRevenue**
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "AnnualRevenue"
   "aggregationFunction": "Sum"
   parametry: LeadStatus (from grid), Owner (from grid), LeadSource, IsPriorityRecord, ...

---

**OPPORTUNITIES KPIs**

Grid + KPI: pridani parametru:
- MinAmmount (number) 
- MaxAmmount (number)
- IsClosed (bool)
- IsWon (bool)

casovy udaj, ovsem jakou formou - today, this month, this year, less 30 days, more 30 days, ... ? podle Salesforce (nejake moznosti tam jsou)

1. **OPPORTUNITIES_AVG_TIME_TO_CLOSE**:
   Průměrný čas (CloseDate - CreatedDate)

1. **OPPORTUNITIES_TOTAL_COUNT**:
   Celkový počet obchodních příležitostí
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "OpportunityId"
   "aggregationFunction": "Count"

1. **OPPORTUNITIES_TOTAL_SALES**: (jmeno?)
   funcjtion: SUM(Amount)

1. **Opportunities_Max_Ammount**
   function: MAX(Ammount)

----
**Queue Agent State KPIs**

- kvuli duplikaci agentu ve frontach se musi pocitat samostatne, NE zavisle na gridove kalkulaci

1. **QUEUE_AGENT_STATE_AT_CAPACITY**:
   Součet hodnoty AtCapacity

4. **QUEUE_AGENT_STATE_AWAY**:
   Součet hodnoty Away

5. **QUEUE_AGENT_STATE_IDLE**:
   Součet hodnoty Idle

6. **QUEUE_AGENT_STATE_ONLINE**:
   Součet hodnoty Online

7. **QUEUE_AGENT_STATE_TOTAL**:
   Součet hodnoty Total


----
**Queue Statistics RT KPIs**

2. **Queue_Statistics_RT_CURRENT_IN_QUEUE**:
   Součet hodnoty InQueue
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "InQueue"
   "aggregationFunction": "Sum"

3. **Queue_Statistics_RT_LONGEST_WAITING_TIME**:
   Maximální hodnota LongestWaiting
   "dependsOnGridCalculationFunction": true
   "dependsOnGridCalculationFunctionColumn": "LongestWaiting"
   "aggregationFunction": "Max"
