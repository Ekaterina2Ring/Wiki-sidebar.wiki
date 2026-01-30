### Wxcc Test Scenario
1. Create GCF:

| № | Grid name           | Parameters           |
|---|---------------------|----------------------|
| 1 | Agent States        | Queues, Agents       |
| 2 | Agent Statistics    | Queues, Channel Type |
| 3 | Queue Statistics    | Queues               |
| 4 | Queue Statistics RT | Queues, Channel Type |
| 5 | User Attributes     | Queues               |

2. Create KCF:

| № | Kpi name                                  | Parameters           |
|---|-------------------------------------------|----------------------|
| 1 | Agents - In State                         | State, Queues        |
| 2 | Queue Statistics - Tasks Abandoned        | Queues, Channel Type |
| 3 | Queue Statistics - Tasks Accepted         | Queues               |
| 4 | Queue Statistics - Tasks Total            | Queues               |
| 5 | Queue Statistics RT - Tasks In Queue      | Queues               |
| 6 | Queue Statistics RT Tasks Longest Waiting | Queues               |