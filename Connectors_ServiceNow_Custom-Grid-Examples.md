# Chat Statistics
This section contains a few configuration examples of Grids that can be created from custom table chat_queue_entry.

##List Of Chats In Queue
The Grid function returns a list of chats currently waiting for an agent, which are then displayed in a tabular format.

### Columns
- number – the number of connected tasks.

- opened_at – the time when the conversation was opened

- queue – the name of the queue

### Calculation Parameters
Parameters:

- ParameterName: action

- Value: waiting
