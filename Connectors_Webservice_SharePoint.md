# Grid Example (JSON response) - SharePoint

--------------------------------------------
> Note: To use SharePoint, you need to set up the Microsoft Graph API.

## Connector Settings

Before creating the Grid, ensure the following fields are configured in the **Connector Settings**:

1. Custom Client Credentials:

| Setting | Value |
| --- | --- |
| API URL | `https://graph.microsoft.com/` |
| Authentication | `OAuth2` |
| OAuth2 Grant Type | `Custom` |
| Token Url | `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token` |
| Token Request Content-Type | x-www-form-urlencoded |
| Username / Client ID | REST Client ID |
| Password / Client Secret | REST Client Secret |
| Access Token Response Type | `Expires In` |
| OAuth2 Custom Body | `{"client_id":"{$API_CLIENT_ID}","client_secret":"{$API_CLIENT_SECRET}","scope":"https://graph.microsoft.com/.default","grant_type":"client_credentials"}` |

1. Client Credentials (JWT)

| Setting | Value |
| --- | --- |
| API URL | `https://graph.microsoft.com/` |
| Authentication | `OAuth2` |
| OAuth2 Grant Type | `Client Credentials (JWT)` |
| Token Url | `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token` |
| Token Request Content-Type| x-www-form-urlencoded |
| Username / Client ID | REST Client ID |
| Access Token Response Type | `Expires In` |
| OAuth2 Custom Body | `{"scope":"https://graph.microsoft.com/.default"}` |
| Algorithm | `PS256` |
| Audience | `https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token` |
| Issuer | REST Client ID |
| Key | Private key, starting with `-----BEGIN PRIVATE KEY-----` |
| Key ID | Certificate ID |
| Subject | REST Client ID |
| X.509 Certificate Chain | Private Certificate, starting with `-----BEGIN CERTIFICATE-----` |

## Grid Metadata

Define the grid’s metadata to configure the API request.

```JSON
{
  "request": {
    "methodType": "GET",
    "query": "v1.0/drives/{DRIVE_ID}/items/{EXCEL_FILE_ID}/workbook/worksheets/{SHEET_NAME}/{TABLE_ADDRESS}",
    "rootPath": "text",
    "isPivotArray": true
  }
}
```

The `{DRIVE_ID}`, `{EXCEL_FILE_ID}`, and `{SHEET_NAME}` placeholders have to be replaced with the respective spreadsheet ID and sheet name. How to work with `{TABLE_ADDRESS}` could be found [on official Microsoft docs page](https://learn.microsoft.com/en-us/graph/api/resources/excel?view=graph-rest-1.0#get-range).

## API Response Preview (Postman)

The json below illustrates the expected API response format that can be used to define column metadata, shown in the next section.

```JSON
{

    "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#microsoft.graph.workbookRange",
    "@odata.id": "...",
    "address": "Sheet1!A20:F24",
    "addressLocal": "Sheet1!A20:F24",
    "columnCount": 6,
    "cellCount": 30,
    "columnHidden": false,
    "rowHidden": false,
    "numberFormat": [...],
    "columnIndex": 0,
    "text": [
        [
            "2025-01-01 8:30",
            "42",
            "2:15:00",
            "Example A"
        ],
        [
            "2025-02-14 12:00",
            "100",
            "0:45:30",
            "Example B"
        ],
        [
            "2025-03-20 19:45",
            "7.5",
            "10:00:00",
            "Random"
        ],
        [
            "2025-04-05 6:10",
            "-12",
            "1:05:00",
            "Example D"
        ],
        [
            "2025-05-30 23:59",
            "9999",
            "0:30:00",
            "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus."
        ]
    ],

[...]

}
```

## Column Metadata

Each column in the grid must be configured with a proper data path using the `data.path` JSON pointer. Below are the metadata definitions for five example columns.

### Column: Datetime

| Property | Value |
| --- | --- |
| Data Type | Text |
| Metadata | {"data": {"path": "0"}} |

### Column: Numeric

| Property | Value |
| --- | --- |
| Data Type | Text |
| Metadata | {"data": {"path": "1"}} |

### Column: Timespan

| Property | Value |
| --- | --- |
| Data Type | Text |
| Metadata | {"data": {"path": "2"}} |

### Column: Text

| Property | Value |
| --- | --- |
| Data Type | Text |
| Metadata | {"data": {"path": "3"}} |

## Expected Result in Grid

Once the grid is configured and the layout is published, the segment displays the current Excel data in real-time.

<img width="496" height="182" alt="Screenshot 2026-01-14 132438" src="https://github.com/user-attachments/assets/4b353867-2b86-48e9-a0bf-bdc26675c426" />
