### AmazonConnect Test Scenario
1. Create GCF:

| № | Grid name        | Parameters        |
|---|------------------|-------------------|
| 1 | Agent Statistics + User Attributes  | Queues |             |
| 2 | Agent Statistics Historical + User Attributes | Queues + Threshold |
| 3 | Queue Statistics Current    | Queues |
| 4 | Queue Statistics Historical | Queues + Threshold|

2. Create KCF:

| № | Kpi name                                       | Parameters          |
|---|------------------------------------------------|---------------------|
| 1 | Statistics Historical - Contacts Handled       | x                   |
| 1 | Statistics Historical - Contacts Handled       | Agents              |
| 1 | Statistics Historical - Contacts Handled       | Queues              |
| 2 | Statistics Historical - Contacts Queued        | x                   |
| 2 | Statistics Historical - Contacts Queued        | Queues              |
| 3 |  Statistics Historical - Service Level         | Threshold           |
| 3 |  Statistics Historical - Service Level         | Threshold, Agents   |
| 4 |  Queues Statistics Current - Agents Online     | x                   |
| 4 |  Queues Statistics Current - Agents Online     | Queues              |
| 5 |  Queues Statistics Current - Contacts In Queue | Queues              |
| 6 |  Queues Statistics Current - Oldest Contact Age| Queues              |




