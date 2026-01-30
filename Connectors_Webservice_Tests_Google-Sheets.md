# Set up your Google account
## 1. Create a Google Cloud Project
---

This is required to use the API and JWT.
1.  Go to **Google Cloud Console**: [https://console.cloud.google.com](https://console.cloud.google.com)
    
2.  At the top → click the project selector → **New Project**
    
3.  Name it & click **Create**.

## 2. Enable Google Sheets API
---

1.  In the left menu: **APIs & Services → Library**
    
2.  Search for **Google Sheets API**
    
3.  Click **Enable**.
    
(Optional but recommended)  
Also enable:
*   **Google Drive API** (helps reading spreadsheets)

## 3. Create a Service Account (for JWT)
---

1.  Go to **APIs & Services → Credentials**
    
2.  Click **Create Credentials → Service Account**
    
3.  Give it a name, e.g.:  
    **sheets-service-account**
    
4.  Click **Create and Continue**  
    (roles are optional – you can skip adding roles)
    
5.  Finish.

## 4. Generate the JWT Key (JSON key)
---

1.  Click the service account
    
2.  Go to **Keys** tab
    
3.  Click **Add Key → Create New Key**
    
4.  Choose **JSON**.
    
5.  A `.json` file will download — **this is your JWT key**.

## 5. Share the Google Sheet with Your Service Account
---
1.  Open your Google Sheet
    
2.  Click **Share**
    
3.  In the email field, paste the **service account’s email**, which looks like:
    

`your-service-acc-name@your-project-id.iam.gserviceaccount.com`

4.  Give **Editor** access
    
5.  Save
---
---
# Request 
### **GET**

`https://sheets.googleapis.com/v4/spreadsheets/SPREADSHEET_ID/values/Sheet1!A1:C10`

# Manifest example
```JSON
[

    {

        "name": "DiffOutputTypes",

        "mergeColumns": [],

        "defaultColumns": [],

        "defaultClientSortingColumns": [],

        "metadata": "{\"request\": {\"methodType\": \"GET\", \"query\": \"v4/spreadsheets/1Sii9egMAebMRThCX_KktfO6dmLSEDSqgXh3gSgiWtng/values/Sheet1!A20:F24\"}, \"rootPath\": \"values\", \"isPivotArray\": true }",

        "parameters": [],

        "columns": [

            {

                "name": "Datetime",

                "metadata": "{\"data\": {\"path\": \"0\"}}",

                "clientSettings": "$GRID_RAW"

            },

            {

                "name": "Numeric",

                "metadata": "{\"data\": {\"path\": \"1\"}}",

                "clientSettings": "$GRID_NUMERIC"

            },

            {

                "name": "Timespan",

                "metadata": "{\"data\": {\"path\": \"2\"}}",

                "clientSettings": "$GRID_RAW"

            },

            {

                "name": "Text",

                "metadata": "{\"data\": {\"path\": \"3\"}}",

                "clientSettings": "$GRID_RAW"

            },

            {

                "name": "DatetimeUnix",

                "metadata": "{\"data\": {\"path\": \"4\"}}",

                "clientSettings": "$GRID_DATETIME"

            },

            {

                "name": "TimespanDouble",

                "metadata": "{\"data\": {\"path\": \"5\"}}",

                "clientSettings": "$GRID_TIMESPAN"

            }

        ]

    }

]
```

## Crucial points for Manifest:
1. Grid metadata should have `"isPivotArray": true` for the connector to be able to work with spreadsheet data.
2. Request path     `v4/spreadsheets/<DOCUMENT_ID>/values/<Sheet_Name>!<Data table range without headers>\`