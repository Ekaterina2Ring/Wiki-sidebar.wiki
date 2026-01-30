# Connector Settings
Fill Api Url, Authentication, Username and Password (or set OAuth Authorization)
[[/.attachments/image-aad2a369-90bd-4258-a945-c7e12f708a76.png|image.png]]

# Grid Example

Name: AggregationApi
[[/.attachments/image-fabcd539-5ffc-44c6-b291-80ca8ab23b7b.png|image.png]]
Metadata:
```
{
  "request": {
    "methodType": "GET",
    "query": "/api/now/stats/incident?sysparm_avg_fields=reassignment_count,business_stc&sysparm_max_fields=reassignment_count&sysparm_group_by=assignment_group,state&sysparm_display_value=all"
  },
  "rootPath": "result"
}
```

## Columns
### Group Name
Data Type: Text
Metadata: `{"data": {"path": "groupby_fields[0].display_value"}}`

### Group ID
Data Type: Text
Metadata: `{"data": {"path": "groupby_fields[0].value"}}`

### State
Data Type: Text
Metadata: `{"data": {"path": "groupby_fields[1].value"}}`

### Max
Data Type: Numeric
Metadata: `{"data": {"path": "stats.max.reassignment_count"}}`

### AvgBusinessStc
Data Type: TimeSpan
Metadata: `{"data": {"path": "stats.avg.business_stc", "value": {"inputType": "timespan", "inputFormat": "seconds"}}}`

### AvgReassignmentCount
Data Type: Numeric
Metadata: `{"data": {"path": "stats.avg.reassignment_count", "value": {"inputType": "numeric", "inputFormat": "double", "outputFormat": "N2"}}}`

## Postman Example
[[/.attachments/image-b163811b-e936-4933-a5ef-71bac4bd0c9f.png|image.png]]