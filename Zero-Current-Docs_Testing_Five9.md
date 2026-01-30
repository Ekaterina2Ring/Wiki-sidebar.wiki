### Five9 Test Scenario
1. Create GCF:

| № | Grid name        | Parameters          |
|---|------------------|---------------------|
| 1 | ACD Status       | Skills              |
| 2 | Agent State + User Attribute     | Skills and Operator Or |
| 2 | Agent State + User Attribute     | Skills and Operator And |
| 3 | Agent Statistics + User Attribute | Skills and Operator Or |
| 3 | Agent Statistics + User Attribute | Skills and Operator And |

2. Create KCF:

| № | Kpi name                                       | Parameters          |
|---|------------------------------------------------|---------------------|
| 0 | Password Expiry Days                           | x                   |
| 1 | ACD Status - Current Longest Queue Time        | Skills              |
| 2 | ACD Status - In Queue                          | Skills              |
| 3 | Agent State - In State                         | AgentStates, Skills |
| 4 | Dispositions Inbound Campaign - No Disposition | Campaigns           |
| 5 | Inbound Campaign - Abandoned                   | Campaigns           |
| 6 | Inbound Campaign - Handled                     | Campaigns           |
| 7 | Inbound Campaign - Total Calls                 | Campaigns           |









