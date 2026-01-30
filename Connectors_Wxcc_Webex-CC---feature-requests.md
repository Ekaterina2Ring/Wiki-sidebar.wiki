## Recent Tasks Grid
add column:
Termination Type – System classification of the last step before the interaction ended (raw value). Possible values include: normal, sudden_disconnect, short_call, self_service, abandoned, overflow, transfer_error, reclassified, transferred/agent_transfer, overflow, etc.

## Queue Statistics Grid
pridat tyto sloupce:

ServiceLevel - Percentage of tasks (calls) handled within the defined service level threshold. Calculated as the sum of accepted and abandoned tasks within service level, divided by total tasks.

AverageQueuedTime - The average time tasks spent waiting in the queue before being handled or abandoned.

AverageConnectedTime - The average duration that accepted tasks were connected to an agent.

AbandonRate - The percentage of tasks that were abandoned (i.e., callers hung up or left the queue before being handled), relative to the total number of tasks.

HandleRate - The percentage of tasks that were accepted (handled by an agent), relative to the total number of tasks.


TasksSuddenDisconnectTermination -Number of tasks (calls) that ended due to a sudden disconnect, such as a network drop or unexpected hang-up.

TasksShortCallTermination - Number of tasks that were terminated shortly after being connected, typically indicating very brief calls (e.g., accidental or test calls).

TasksTransferToDNTermination - Number of tasks that ended because they were transferred to a Directory Number (DN), such as another extension or external number.

TasksSelfServiceTermination - Number of tasks that were completed through self-service options (e.g., IVR) without agent intervention.

TasksQuickDisconnectTermination - Number of tasks that were disconnected quickly, often before meaningful interaction could occur (e.g., caller hangs up immediately).

TasksNormalTermination - Number of tasks that ended through the standard call flow, such as the caller and agent finishing the conversation normally.

## Queue Statistics KPIs
pridat kpis ktere odpovidaji sloupcum pridanym vyse

## Agent States Grid
add column:
Login Time – Timestamp of when the agent logged into the current session. If the agent is not logged in, the value is empty.