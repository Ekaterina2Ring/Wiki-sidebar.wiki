### SNOW Test Scenario
1. Create GCF:

| № | Grid name                 | Parameters           |
|---|---------------------------|----------------------|
| 1 | AssignmentGroupStates     | AssignmentGroup, State, Table|
| 2 | AssignmentGroupStatistics | AssignmentGroup, Table |
| 3 | TaskList                  | MinimumPriority, NotEmptyFields, State, Active, ExcludeState |
| 4 | TaskStates                | State, Priority, AssignmentGroup |
| 5 | TaskStatistics            | AssignmentGroup, Priority, Table |

2. Create Custom GCF

| № | Grid name                 | Parameters           |
|---|---------------------------|----------------------|
| 1 | Incident                  | Vsechny              |
| 2 | AgentTotalTasksInPriority | Vsechny              |
| 3 | AgentStatistics           | Vsechny              |

2. Create KCF:

| № | Kpi name                                  | Parameters           |
|---|-------------------------------------------|----------------------|
| 1 | PA - Scorecard                    | Scorecard |
| 2 | Tasks - Closed        | Priority, State |
| 3 | Tasks - Longest Waiting         | Priority, State |
| 4 | Tasks - In Interval           | Vsechny |