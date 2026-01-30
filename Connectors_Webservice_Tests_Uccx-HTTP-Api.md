# Connector Settings
- Api URL: https://uccx15.2ring.cz:9443/
- Authentication: None

# Grid Calcualtion Examples
partial manifests: https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/DWConnectors?version=GBmaster&path=/Build/Sdk/Rest/Testing/ManifestsPartial/Grids/Uccx

[[/.attachments/image-0ecc382b-06d9-43ab-9459-7ad11388e93e.png|image.png]]

### Grid Metadata:

```
{
		"name": "ChatQueueStatistics",
		"mergeColumns": [
			"QueueId"
		],
		"defaultColumns": ["QueueName", "InQueue", "AgentsReady", "AgentsNotReady"],
		"defaultClientSortingColumns": [],
		"metadata": "{\"request\": {\"methodType\": \"POST\", \"query\": \"realtime/ChatQueueStatistics\"}}",
		"parameters": [],
		"columns": [
			{
				"name": "QueueId",
				"metadata": "{\"data\": {\"path\": \"ChatQueueStatistics.queueId\"}}"
			},
			{
				"name": "QueueName",
				"metadata": "{\"data\": {\"path\": \"ChatQueueStatistics.queueName\"}}"
			},
			{
				"name": "InQueue",
				"metadata": "{\"data\": {\"path\": \"ChatQueueStatistics.contactsQueued\"}}"
			},
                        {
				"name": "AgentsReady",
				"metadata": "{\"data\": {\"path\": \"ChatQueueStatistics.agentsReady\"}}"
			},
			{
				"name": "AgentsNotReady",
				"metadata": "{\"data\": {\"path\": \"ChatQueueStatistics.agentsNotReady\"}}"
			},
...
                   ]
}

```


# Postman Example

[[/.attachments/image-a1ba28c5-b83c-4868-964e-00903385b1f6.png|image.png]]
