# Connector Settings

Fill Api Url, Authentication, Grant Type, Token Url, Client ID, Client Secret, Access Key Id, Acces Key Secret, Access Token Response type

[[/.attachments/image-2cf8ecb9-840b-498d-8016-44361d1b5189.png|image.png]]

# Grid Calculation Example

[[/.attachments/image-cbb3b6e3-e256-4e48-9683-ddc98863ef0f.png|image.png]]

Description: Skill Activity
Metadata (formated):
```
{
  "request": {
    "methodType": "GET",
    "query": "incontactapi/services/v26.0/skills/activity"
  },
  "rootPath": "skillActivity"
}
```

## Columns

### SkillName
- Data Type: Text
- Metadata: `{"data": {"path": "skillName"}}`

## AgentsLoggedIn
- Data Type: Numeric
- Metadata: `{"data": {"path": "agentsLoggedIn"}}`

## Postman Example
[[/.attachments/image-2a94c055-4f7d-4c45-a1d6-7c34086df748.png|image.png]]