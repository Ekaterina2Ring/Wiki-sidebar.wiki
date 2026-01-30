[[_TOC_]]

nasel jsem na githubu repo kde jsou ukazkove requesty: 
https://github.com/WebexSamples/webex-contact-center-api-samples/tree/main/reporting-samples/graphql-sample/taskDetails/Performing%20Aggregations

# Prirustkove stahovani
Protoze `from` a `to` parametery se vztahuji k `createdTime` task fieldu a nejde zmenit, tak je treba pouzit v kombinaci s `filter`, kde bude bud `endedTime` nebo `lastActivityTime`.

Example bez filteru:
[[/.attachments/image-dbb0d93d-e3fb-4ca8-a20f-7edc3b7c6fcc.png|image.png]]

Example s `endedTime`:
[[/.attachments/image-d970a68c-d957-4082-bdf5-5a3e710e3dd7.png|image.png]]

Example s `lastActivityTime`:
[[/.attachments/image-f58ad8c0-b4c6-48ab-8e3f-ad7359f8582b.png|image.png]]

# Aggregations
Example request:

```
{
   taskDetails(
	aggregations: 
		[
			{ field: "queueDuration", name: "LongestAcceptedQueueTime", type: max, filter: { connectedDuration: { gt: 0 }}}
			{ field: "ringingDuration", name: "LongestAcceptedRingingTime", type: max, filter: { connectedDuration: { gt: 0 }}}
			{ field: "conferenceDuration", name: "LongestConferenceTime", type: max }
			{ field: "connectedDuration", name: "LongestConnectedTime", type: max }
			{ field: "consultDuration", name: "LongestConsultTime", type: max }
			{ field: "holdDuration", name: "LongestHoldTime", type: max }
			{ field: "queueDuration", name: "LongestQueueTime", type: max }
			{ field: "ringingDuration", name: "LongestRingingTime", type: max }
			{ field: "selfserviceDuration", name: "LongestSelfServiceTime", type: max }
			{ field: "wrapupDuration", name: "LongestWrapupTime", type: max }

			{ field: "queueDuration", name: "TotalAcceptedQueueTime", type: sum, filter: { connectedDuration: { gt: 0 }}}
			{ field: "ringingDuration", name: "TotalAcceptedRingingTime", type: sum, filter: { connectedDuration: { gt: 0 }}}
			{ field: "conferenceDuration", name: "TotalConferenceTime", type: sum }
			{ field: "connectedDuration", name: "TotalConnectedTime", type: sum }
			{ field: "consultDuration", name: "TotalConsultTime", type: sum }
			{ field: "holdDuration", name: "TotalHoldTime", type: sum }
			{ field: "queueDuration", name: "TotalQueueTime", type: sum }
			{ field: "ringingDuration", name: "TotalRingingTime", type: sum }
			{ field: "selfserviceDuration", name: "TotalSelfServiceTime", type: sum }
			{ field: "totalDuration", name: "TotalTime", type: sum }
			{ field: "wrapupDuration", name: "TotalWrapupTime", type: sum }
				
			{ field: "terminationType", name: "TasksAbandoned", type: count, filter: { terminationType: { equals: "abandoned" }}}
			{ field: "terminationType", name: "TasksAbandonedInServiceLevel", type: count, filter: { and: [{ terminationType: { equals: "abandoned"}}, { isWithInServiceLevel: { equals: true }}]}}
			{ field: "connectedDuration", name: "TasksAccepted", type: count, filter: { connectedDuration: { gt: 0 }}}
			{ field: "terminationType", name: "TasksAcceptedInServiceLevel", type: count, filter: { and: [{ connectedDuration: { gt: 0 }}, { isWithInServiceLevel: { equals: true }}]}},
			{ field: "isCallback", name: "TasksCallback", type: count, filter: { isCallback: { equals: true }}}
			{ field: "conferenceCount", name: "TasksConferenced", type: count, filter: { conferenceCount: { gt: 0 }}}
			{ field: "consultCount", name: "TasksConsulted", type: count, filter: { consultCount: { gt: 0 }}}
			{ field: "isContactEscalatedToQueue", name: "TasksEnqueued", type: count, filter: { isContactEscalatedToQueue: { equals: true }}}
			{ field: "holdCount", name: "TasksHeld", type: count, filter: { holdCount: { gt: 0 }}}
			{ field: "isContactOffered", name: "TasksOffered", type: count, filter: { isContactOffered: { equals: true }}}
			{ field: "id", name: "TasksOutdial", type: count, filter: { direction: { equals: "outdial" }}}
			{ field: "selfserviceCount", name: "TasksSelfService", type: count, filter: { selfserviceCount: { gt: 0 }}}
			{ field: "id", name: "TasksTotal", type: count }
			{ field: "transferCount", name: "TasksTransferred", type: count, filter: { transferCount: { gt: 0 }}}
			{ field: "agentToAgentTransferCount", name: "TasksTransferredToAgent", type: count, filter: { agentToAgentTransferCount: { gt: 0 }}}
			{ field: "agentToQueueTransferCount", name: "TasksTransferredToQueue", type: count, filter: { agentToQueueTransferCount: { gt: 0 }}}
		]
	from: 1695333600000
	to: 1695420000000
	filter: {
		and: [{ }]
	}
	) {
	pageInfo {
		hasNextPage
		endCursor
	}
	tasks {
		lastQueue {
			id
			name
		}
		channelType
		aggregation {
			name
			value
		}
	}
}
}
```
Example TaskDetailsFilters s vice hodnotami:
[[/.attachments/image-46592bdc-293a-4b77-84f8-33a1405a9110.png|image.png]]