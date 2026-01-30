### Custom – Longest Waiting
This KPI function returns the longest waiting time in a custom table. Fieldname defines which column is used to find longest waiting time.

Parameters: fieldName, timeField, timePeriod, other fields selected as calculation parameters during installation.

### Custom – Count
This KPI function returns a count of records in a custom table. Fieldname defines which column is to be counted.

Parameters: fieldName, timeField, timePeriod, other fields selected as calculation parameters during installation.


# Chat Statistics
This section contains a few configuration examples of KPIs that can be created from custom table chat_queue_entry.


### Chats - Abandoned
This KPI function returns the number of not connected chats. The customer terminated the chat before connecting to the agent.

KPI Calculation: Custom Count for chat_queue_entry

Parameters:

- ParameterName: active, Value: 0

- ParameterName: action, Value: abandoned

- ParameterName: fieldname, Value: number

### Chats - Active
This KPI function returns the number of chats, that are currently Waiting or In Process.

KPI Calculation: Custom Count for chat_queue_entry

Parameters:

- ParameterName: active, Value: 1

- ParameterName: fieldname, Value: number

- ParameterName: timePeriod, Value: Today

### Chats - Completed
This KPI function returns the number of non active (ended) chats.

KPI Calculation: Custom Count for chat_queue_entry

Parameters:

- ParameterName: active, Value: 0

- ParameterName: fieldname, Value: number

### Chats - Handled
This KPI function returns the number of non active (ended) chats, that were associated with the agent before.

KPI Calculation: Custom Count for chat_queue_entrly

Parameters:

- ParameterName: active, Value: 0

- ParameterName: action, Value: accepted

- ParameterName: fieldname, Value: number

### Chats - In Progress
This KPI function returns the number of current chats between an agent and customer.

KPI Calculation: Custom Count for chat_queue_entry

Parameters:

- ParameterName: active, Value: 1

- ParameterName: action, Value: accepted

- ParameterName: fieldname, Value: number

- ParameterName: timePeriod, Value: Today

### Chats - In Queue
This KPI function returns the number of chats waiting for an agent.

KPI Calculation: Custom Count for chat_queue_entry

Parameters:

- ParameterName: active, Value: 1

- ParameterName: action, Value: waiting

- ParameterName: fieldname, Value: number

- ParameterName: timePeriod, Value: Today