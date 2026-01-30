[[_TOC_]]


# Chats Abandoned
## Vysledek
Chat Queue Statistics -> Abandoned 
Chat Agent Statistics -> Rejected

## Detail

Formula for Agents
```
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 1 THEN tacd.[contactID] ELSE NULL END) AS [ChatsAbandoned],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 4 THEN tacd.[contactID] ELSE NULL END) AS [ChatsAborted],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 6 THEN tacd.[contactID] ELSE NULL END) AS [ChatsCleared],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 4 AND tcd.[dispositionReason] = 'chat_agent_connection_failure'
			THEN tacd.[contactID] ELSE NULL END) AS [ChatsConnectionFailure],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 3 THEN tacd.[contactID] ELSE NULL END) AS [ChatsDoNotCare],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 2 THEN tacd.[contactID] ELSE NULL END) AS [ChatsHandled],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 5 THEN tacd.[contactID] ELSE NULL END) AS [ChatsRejected],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 7 THEN tacd.[contactID] ELSE NULL END) AS [ChatsUnknown],
```
Formula for Queues
```
SUM(CASE WHEN tcd.[contactDisposition] = 1 THEN 1 ELSE 0 END) AS [ChatsAbandoned],
SUM(CASE WHEN tcd.[contactDisposition] = 2 THEN 1 ELSE 0 END) AS [ChatsHandled],
SUM(CASE WHEN tcd.[contactDisposition] = 3 THEN 1 ELSE 0 END) AS [ChatsDoNotCare],
SUM(CASE WHEN tcd.[contactDisposition] = 4 THEN 1 ELSE 0 END) AS [ChatsAborted],
SUM(CASE WHEN tcd.[contactDisposition] = 5 THEN 1 ELSE 0 END) AS [ChatsRejected],
SUM(CASE WHEN tcd.[contactDisposition] = 6 THEN 1 ELSE 0 END) AS [ChatsCleared],
SUM(CASE WHEN tcd.[contactDisposition] = 7 THEN 1 ELSE 0 END) AS [ChatsUnknown],

SUM(CASE WHEN tcd.[contactDisposition] = 2 AND tcd.[dispositionReason] = 'chat_agent_connection_failure' THEN 1 ELSE 0 END) AS [ChatsConnectionFailure],
```

[[/.attachments/image-716dcee6-e9f0-41b4-9d48-6155a10c746b.png|image.png]]

# Emails Statistics
## Vysledek

### Queue Disposition = 4, Agent Disposition = 1

Email Queue Statistics -> Aborted and Discarded
Email Agent Statistics -> Abandoned

### Queue Disposition = 2, Agent Disposition = 2 / 3

Email Queue Statistics -> Handled and Requeued/Sent
Email Agent Statistics -> Handled or DoNotCare


## Detail
Formula for Agents
```
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 1 THEN tacd.[contactID] ELSE NULL END) AS [EmailsAbandoned],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 2 THEN tacd.[contactID] ELSE NULL END) AS [EmailsHandled],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 3 THEN tacd.[contactID] ELSE NULL END) AS [EmailsDoNotCare],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 4 THEN tacd.[contactID] ELSE NULL END) AS [EmailsAborted],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 5 THEN tacd.[contactID] ELSE NULL END) AS [EmailsRejected],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 6 THEN tacd.[contactID] ELSE NULL END) AS [EmailsCleared],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 7 THEN tacd.[contactID] ELSE NULL END) AS [EmailsUnknown],

COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 4 AND tcd.[dispositionReason] = 'email_agent_discarded'
	THEN tacd.[contactID] ELSE NULL END) AS [EmailsDiscarded],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 2 AND tcd.[dispositionReason] LIKE 'email_requeue%'
	THEN tacd.[contactID] ELSE NULL END) AS [EmailsRequeued],
COUNT(DISTINCT CASE WHEN tacd.[contactDisposition] = 2 AND (tcd.[dispositionReason] = 'email_agent_replied' OR tcd.[dispositionReason] = 'email_agent_forward')
	THEN tacd.[contactID] ELSE NULL END) AS [EmailsSent],
```

Formula for Queues
```
SUM(CASE WHEN tcd.[contactDisposition] = 1 THEN 1 ELSE 0 END) AS [EmailsAbandoned],
SUM(CASE WHEN tcd.[contactDisposition] = 2 THEN 1 ELSE 0 END) AS [EmailsHandled],
SUM(CASE WHEN tcd.[contactDisposition] = 3 THEN 1 ELSE 0 END) AS [EmailsDoNotCare],
SUM(CASE WHEN tcd.[contactDisposition] = 4 THEN 1 ELSE 0 END) AS [EmailsAborted],
SUM(CASE WHEN tcd.[contactDisposition] = 5 THEN 1 ELSE 0 END) AS [EmailsRejected],
SUM(CASE WHEN tcd.[contactDisposition] = 6 THEN 1 ELSE 0 END) AS [EmailsCleared],
SUM(CASE WHEN tcd.[contactDisposition] = 7 THEN 1 ELSE 0 END) AS [EmailsUnknown],

SUM(CASE WHEN tcd.[contactDisposition] = 4 AND tcd.[dispositionReason] = 'email_agent_discarded' THEN 1 ELSE 0 END) AS [EmailsDiscarded],
SUM(CASE WHEN tcd.[contactDisposition] = 2 AND tcd.[dispositionReason] LIKE 'email_requeue%' THEN 1 ELSE 0 END) AS [EmailsRequeued],
SUM(CASE WHEN tcd.[contactDisposition] = 2 AND tcd.[dispositionReason] = 'email_agent_replied' OR tcd.[dispositionReason] = 'email_agent_forward' THEN 1 ELSE 0 END) AS [EmailsSent],
```

[[/.attachments/image-532dda74-f545-4542-bd39-4155d2054f61.png|image.png]]


