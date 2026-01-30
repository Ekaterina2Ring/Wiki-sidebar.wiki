|||
|--|--|
|*|Added in Uccx 11.6|
|**|Added in Uccx 11.6(2)|
|***|Added in Uccx 12.5|

# TextAgentConnectionDetail

| Column | Description |
|--|--|
| contactid | Alphanumeric identifier for the contact. |
| contactseqnum | Contact sequence number that the system assigned to the contact or the leg. Each leg of a contact is assigned a new contact sequence number. |
| nodeid | Numeric identifier for the node. |
| resourceid | Numeric identifier for the resource. |
| startdatetime | Date and time that the contact or leg entered the system. |
| enddatetime | Date and time that the contact or the leg was transferred or disconnected. |
| qindex | A new qIndex is created whenever a Unified CCX contact is conferenced to a Unified CCX route point. |
| accepttime | Amount of time, in seconds, that passed from the time a contact or leg was presented to an agent and the agent answered the contact. |
| talktime | Amount of time, in seconds, that passed from the time an agent answered the contact or the leg to the time the contact or the leg was disconnected or transferred, not including hold time. |
| worktime | Amount of time, in seconds, that an agent spent in Work State after the contact or the leg. |
| wrapupdata | After-contact information that the agent enters through the Agent Desktop user interface while the agent is in the work state. |
| contactdisposition* | Disposition of the contact. |
| loginsessionid*** | Unique identifier of an agent login session. This identifier remains the same until the session ends. |
| mediasessionid*** | Indicates the media session identifier assigned while assigning the contact. It can be 1 to 5 for ‘Chat’ media and 26 to 30 for ‘Email’ media, depending on the maximum sessions configured by the administrator in ‘Channel Parameter’ configuration page of AppAdmin. |
| csqrecordid*** | Numeric identifier of the CSQ in which the agent received an email or chat contact. |

# TextAgentStateDetail

| Column | Description | Notes |
|--|--|--|
| agentid | Identifier of the agent whose state has changed. |
| statechangedatetime | Date and time that the chat agent state changed. |
| agentstateid | Event that triggered the chat agent state change: <br>0 - Logon<br>1 - Log off<br>2 - Not available<br>3 - Available<br>4 - Busy<br>5 - Unknown<br>6 - Partial busy*<br>7 - Reserved* | Podle dokumentace se Partial Busy a Reserved pridal az v 11.6, ale kdo vi, i kdyz to cislovani by tomu tak naznacovalo |
| reasoncode | Code, as written to the database, for the reason that the chat agent changed to Not Ready state or to Log Out state.<br>32750 - Non chat agent<br>32755 - Contact ended<br>32757 - Media handler failure<br>32760 - Login<br>32763 - Contact not accepted<br>32764 - CCX failure<br>32765 - Connection down | Existuji reason codes, ktery nejsou zdokumentovany a informix.reasoncodelabelmap je voice only |
| routingtype | Routing type of the contact or leg: <br>0 - Interactive<br>1 - Non Interactive| Interactive by mel byt chat a Non-Interactive email<br>!!! Jak na nasem Uccx, tak dCloud Uccx je Interactive = 1 a Non-Interactive = 2 |
| loginsessionid*** | Unique identifier of an agent login session. This identifier remains the same until the session ends. |
| contactid*** | Alphanumeric identifier for the contact. This field will have an identifier only if the agent state changes due to allocating or handling a contact. Else, it will be NULL. |

# TextContactDetail

| Column | Description | Notes |
|--|--|--|
| contactid | Alphanumeric identifier for this record. |
| contactseqnum | Contact sequence number that the system assigned to the contact or the leg. Each leg of a contact is assigned a new contact sequence number. |
| nodeid | Numeric identifier for the node. |
| contacttype  | Type of contact or leg:<br>1 - Incoming. Outside contact received by the Unified CCX system. |
| mediatype | Type of the media such as email and other media types.<br>1 - Chat<br>3 - Email |
| contactdisposition | Disposition of the contact or the leg.<br>1 - Abandoned<br>2 - Handled<br>3 - Do not care<br>4 - Aborted<br>5 - Rejected<br>6 - Cleared<br>7 - Unknown |
| dispositionreason | Reason why the contact is aborted or rejected by the system.<br>Unknown<br>Chat_agent_ended<br>Chat_customer_ended<br>Chat_agent_aborted<br>Chat_agent_abandoned<br>Chat_customer_abandoned<br>Chat_abandoned_timeout<br>Chat_customer_abandoned<br>Chat_customer_waited<br>Chat_system_failure<br>Chat_system_failure_before_agent_joined<br>Chat_agent_connection_failure<br>Chat_agent_end_before_in_chatroom | Seznam v Cisco docs neni complete. Emaily maji vlastni hodnoty + i nektere chatove chybi |
| originatortype | Originator of the contact or the leg:<br>1 - Agent. Contact originated by an agent.<br>2 - Unknown. Contact originated from outside.|
| originator | Numeric identifier of the agent who originated the contact or the leg.<br>Used only if originatorType is 1. |
| destinationtype | Destination of the contact or the leg:<br>1 - Agent. Contact presented to an agent.<br>Null if no destination. | Eh... jak na nasem Uccx, tak dCloud Uccx ma tento sloupec pouze hodnotu = 2 |
| destination | Numeric identifier of the agent who received the contact or the leg.<br>Used only if destinationType is 1. |
| startdatetime | Date and the time that the contact or the leg is presented to the agent. |
| enddatetime | Date and time that the contact or the leg is transferred or disconnected. |
| tagid | The string with which the contact or the leg is tagged. |
| source** | Source from which the contact originated.<br>1 - Bubble Chat<br>2 - Fb Messenger<br>-1 - Others | Vypada, ze plati pouze pro chat. Emaily maji hodnotu NULL |

# TextContactQueueDetail

| Column | Description |
|--|--|
| contactid | Alphanumeric identifier for the contact. |
| contactseqnum | Contact sequence number that the system assigned to the contact or the leg. Each leg of a call is assigned a new contact sequence number. |
| nodeid | Numeric identifier for the node. |
| csqrecordid | Numeric identifier for the chat and email CSQ. |
| qindex | A new qIndex is created whenever a Unified CCX contact is conferenced to a Unified CCX route point. |
| disposition | Disposition for this leg of the contact for this CSQ.<br>1 - Abandoned<br>2 - Handled by CSQ<br>3 - Dequeued from CSQ<br>4 - Handled by another CSQ |
| metservicelevel | Contact answered within the configured number of seconds of queue time for this CSQ.<br>t - Yes<br>f - No |
| queuetime | Number of seconds the contact spent in queue for this CSQ and this leg of the contact. |

# TextCustomerDetails
Note: Pouze potencionalne relevantni na Word Cloud, nic jineho imo - Jirka

# TextAgentWrapupDetail**
| Column | Description |
|--|--|
| contactid | Alphanumeric identifier for the contact. |
| resourceid | Numeric identifier for the resource. |
| reasonid | Numeric identifier for the reason. |
| wrapuptime | Date and time that the Wrap-Up is applied. |
| mediatype | Type of the media such as email and other media types.<br>1 - Chat<br>3 - Email |

# TextRatingDetail**
Note: Vztahuje s pouze k chatum. Dovedl bych si predstavit, ze by toto nekdo chtel videt v Agentskem gridu a mozna i jako KPI -> potencionalne novy stat

| Column | Description |
|--|--|
| contactid | Alphanumeric identifier for this record. |
| rating | The rating given by the customer. |
| ratingtime | Date and time the customer assigned the rating. |