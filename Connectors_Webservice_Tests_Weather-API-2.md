https://www.weatherapi.com/

je nutne se zaregistrovat a vygenerovat si API Key (secret-key)

# Connector Settings
Api Url: https://api.weatherapi.com/
Authentication: None
Api Key: _secret-key_

# Grid Example JSON
[[/.attachments/image-b12fa690-ad41-4e6c-a857-bd6c3d7e5d2d.png|image.png]]

Metadata:
```
{"request": {"methodType": "GET", "query": "/v1/current.json?key={$API_KEY}&q=London&aqi=no"}}
```
## Columns

### Location
Data Type: Text
Metadata: `{"data": {"path": "location.name"}}`

### Condition
Data Type: Text
Metadata: `{"data": {"path": "current.condition.text"}}`

### TemperatureCelcius
Data Type: Numeric
Metadata: `{"data": {"path": "current.temp_c"}}`

### TemperatureFahrenheit
Data Type: Numeric
Metadata: `{"data": {"path": "current.temp_f"}}`

## Postman Example
[[/.attachments/image-d7144a81-8b71-4670-a137-b9ed35a9a70b.png|image.png]]

## Grid Example XML
[[/.attachments/image-dd384b1a-e72d-4367-8172-01f12fdc1ecc.png|image.png]]

Metadata:
```
{"request": {"methodType": "GET", "contentType": "xml", query": "/v1/forecast.xml?key={$API_KEY}&q=London&aqi=no"}}
```

## Columns

### Location
Data Type: Text
Metadata: `{"data": {"path": "/root/location/name"}}`

### Condition At 9
Data Type: Text
Metadata: `{"data": {"path": "//hour[contains(time, '09:00')]/condition/text"}}`

### TemperatureCelcius At 9
Data Type: Numeric
Metadata: `{"data": {"path": "//hour[contains(time, '09:00')]/temp_c"}}`

## Postman Example
[[/.attachments/image-db2611cc-0b06-4d61-b480-36ef72d95c40.png|image.png]]

# KPI Example

Metadata:
```
{
  "request": {
    "methodType": "GET",
    "query": "/v1/current.json?key={$API_KEY}&q=London&aqi=no"
  },
  "data": {
    "path": "current.temp_c",
    "value": {
      "inputType": "number",
      "outputFormat": "N0"
    }
  }
}

```