### Salesforce Test Scenario
Aktualne bych otestoval uplne vsechno, jelikoz nedokazeme poradne rict co bude casto pouzivane a jake budou typicke scenare pouzite, prijde mi hloupe, sem vypisovat vsechno a nebo tu varit z vody co se asi bude pouzivat.

1. Create GCF:

| № | Grid name                | Parameters             |
|---|--------------------------|------------------------|
| 1 | Agent Case Statistics RT | Queues, Agents         |
| 2 | Agent Case Statistics    | Queues, Agents         |
| 3 | Agent State              | Queues, Agents, Status |
| 4 | Agent Statistics         | Queues, Agents         |
| 5 | Agent Work               | Queues, Agents, Status |
| 6 | Case Statistics          | Case Origin, Queues, Service Channel |
| 7 | Leads                    | Company, Lead Status   |
| 8 | Opportunities            | Account, IsWon, MaxAmmount, OpportunityStage|
| 9 | Queue Agent State        | Queues, Service Channel |
| 10 | Queue Statistics        | Queues, Service Channel |
| 11 | Queue Statistics RT     | Queues, Service Channel |
| 12 | Work Item Statistics    | Queues, Service Channel |
| 13 | User Attributes         | Queues, Entity          |


2. Create KCF:

| № | Kpi name                                  | Parameters           |
|---|-------------------------------------------|----------------------|
| 1 | Agent Statistics - Total                  | State, Queues        |
| 2 | a vsechny ostani KPI | vsechno
