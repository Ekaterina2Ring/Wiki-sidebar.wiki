# Google
Pokud by po nekom vyzadovalo verification code, tak account je spojeny s Tondovym cislem. Mel by tam byt take pridan ten shared email, co se pouzil pro Salesforce.

Email: `u3787229322@gmail.com`
Password:  `TwoRing123-`

## Connector Settings
Web Service API 
| Setting | Value |
|--|--|
| Api Url | `https://sheets.googleapis.com/` |
| Authentication | `OAuth2` |
| OAuth2 Grant Type | `JWT` |
| Token Url | `https://oauth2.googleapis.com/token` |
| Access Token Response Type | `Expires In` |

OAuth2 - JWT
| Setting | Value |
|--|--|
| Algorithm | `RS256` |
| Audience | `https://oauth2.googleapis.com/token` |
| Issuer | `webservice-connector@astute-lyceum-481411-u3.iam.gserviceaccount.com` |
| Key | <PRIVATE_KEY> |
| Suubject | `webservice-connector@astute-lyceum-481411-u3.iam.gserviceaccount.com` |
| Time To Live | `3600` |
| Additional Claims | `{"scope": "https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive"}` |

PRIVATE_KEY
```
-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDo/eS5SDUX8FGm
UmN+cuA2c3B358DllBrT4ZbgjNli+o/Fav0VFpSwE5GeAMLAB/k7FDu1tJy3e8I7
TvQ43V3/PcrRrPyfApcGxPMHgTKZty5lJy3moKf1mX5sV14XUDISikz4JXkYvIF9
HgJopw9bbrHjkVAmSztO7+GcbpRPs35UU49tOcmT4SIRCJBA8J7GRXw90MGaj2ij
O9qPbxSUENAHjZKAk1huirC6udqbyYKy2iOFakP2hYuMtWqhGBfk7x1gYz5qryCd
w6LYZ9WIVdPnprNhyGEufj50KNGaO/1fT+XlDLnv4q2KIIYtxpNONxvGzPPJZX0m
DaTmMOK7AgMBAAECggEAL4gsc0gx3LJgVegU+CUDbNhcJ3oWNj/iwTsShrj1WGX5
krLi8rxqlQlI+cz57icyR0U3cThpiF0tIOBYnok6temrSN9boizrFqxzUCKhag6e
3nABwz0fRtGLoxqnzWXE8VdZoH40mEFMwXOv1h3O2j5Y+C4bBdTvQolZo4pDo4Z9
GnrYyH4YaNrD9ytobmlpPLkHK7I2KOMV383UiF9zSatSuAL+GHrnCdRy5opqpW2m
LHEzMYKzeNLYL63UgHVcICSLPJix0D8Yixxe+kS38qEa7mVWi7E7Q6hXkMteJin2
VRMmFXEyaZE+I3RxxYHIP04MG4s1bAni2ecgnqd5UQKBgQD8Dnu6D4QW7ixEwkoM
sDs6Retm30yu0eu5tKhmntzm0/4zInmUjoCnWPDqO6d/UpOid44p0clasbUid5GQ
9HXU2lGbolFW5DefFjKDxuIBVKZsV26Yw3U0JINNGeeOKRycRF4v6IA8gHihCTC6
+O+ZrraMns/2BdNBRQsYMhCj5wKBgQDsow2mz/bbrlauoKsk+xgffeVdATQd6A40
XzTR/NNc3p7DldBI78tlcDc6qdwlmYwL7JMsFXk4Fp/o+hC83whEi2MyJO5IUPOk
aXzwOMfYRgvlBrxusaEzwwcY2dXAj0IkMmP1xi8hXDJpi+C4cWRm7v8OzNwnezUf
Wnsq+tDwDQKBgQDjdxKTM4NpyiCrIIcA8l1Q1l585NFoBstrOKysh3sk2HVToi4E
MaHK5Ant6E3dKiFPggMKnGbQ8QRdCXiVTvezUh5JjG9JMgU8DSUjJO06dDEIHtMR
C3sOxlCz2MfN1C4cm9o/89sePnYeJZQTd6mKkE/vkTZteI5QHcXIXQ4FSwKBgA5d
+/czyy4dUJ/7m0h8gkNvNlzGNO7X5vzhBuj067RIw+TmFKZJANVg0cmbBIW349vZ
ejoD978jCIRxolCFThAzUkt6GImFeLVzviUrnV6RKim2lfw2hq4I2kZ0+1hcmkxu
TsleRgBFg74KwxMPt2PUgOHaKEexYFFOAgpi/gqFAoGBAN5r4jJV0Kba+MpZDnPj
p8VRE92vTt9/G09JtNmjXZm6czFT1O0o6n2/6m/h2TSHc72cCkP8pjvZDKrOGMrt
hHNX23q3v+VwAVW+gj5d1Von6YfEkV1u1PId0d26Om/kfK1qqs6go8jjxXQP3gnO
WIFA9EzCW4/9NrqffiiqiE5h
-----END PRIVATE KEY-----
```

## Partial Manifest
```
{
    "gridCalculationFunctions": [
        {
            "name": "AnimeTable",
            "mergeColumns": [],
            "defaultColumns": [],
            "defaultClientSortingColumns": [],
            "metadata": "{\"request\": {\"methodType\": \"GET\", \"query\": \"v4/spreadsheets/1KBQtDsHI1XkaVW8fNRhtSIuonUW3x7u33KlkRIqhUQY/values/Anime!A2:F8\"}, \"rootPath\": \"values\", \"isPivotArray\": true }",
            "parameters": [],
            "columns": [
                {
                    "name": "Frieren",
                    "metadata": "{\"data\": {\"path\": \"0\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Frieren",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "TheApothecaryDiaries",
                    "metadata": "{\"data\": {\"path\": \"1\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "The Apothecary Diaries",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "SpyXFamily",
                    "metadata": "{\"data\": {\"path\": \"2\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Spy X Family",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "Dandadan",
                    "metadata": "{\"data\": {\"path\": \"3\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Dandadan",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "86",
                    "metadata": "{\"data\": {\"path\": \"4\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "86",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "ShamanKing",
                    "metadata": "{\"data\": {\"path\": \"5\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Shaman King",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                }
            ],
            "defaultDisplayName": "Anime Table",
            "includeUsedColumnsInFormulaHash": false,
            "isLocked": false,
            "lockBuiltInColumns": false,
            "lockParameters": false,
            "supportIntervals": false,
            "supportTimezone": true
        },
        {
            "name": "DiffOutputTypes",
            "mergeColumns": [],
            "defaultColumns": [],
            "defaultClientSortingColumns": [],
            "metadata": "{\"request\": {\"methodType\": \"GET\", \"query\": \"v4/spreadsheets/1KBQtDsHI1XkaVW8fNRhtSIuonUW3x7u33KlkRIqhUQY/values/Sheet1!A20:F24\"}, \"rootPath\": \"values\", \"isPivotArray\": true }",
            "parameters": [],
            "columns": [
                {
                    "name": "Datetime",
                    "metadata": "{\"data\": {\"path\": \"0\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Datetime",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "Numeric",
                    "metadata": "{\"data\": {\"path\": \"1\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0:F0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"0\"}}}",
                    "defaultDisplayName": "Numeric",
                    "dataType": "Numeric",
                    "isLocked": false,
                    "storageDataType": "INT",
                    "isDerived": false
                },
                {
                    "name": "Timespan",
                    "metadata": "{\"data\": {\"path\": \"2\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Timespan",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "Text",
                    "metadata": "{\"data\": {\"path\": \"3\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Text",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "DatetimeUnix",
                    "metadata": "{\"data\": {\"path\": \"4\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0:HH:mm:ss}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Datetime Unix",
                    "dataType": "DateTime",
                    "isLocked": false,
                    "storageDataType": "BIGINT",
                    "isDerived": false
                },
                {
                    "name": "TimespanDouble",
                    "metadata": "{\"data\": {\"path\": \"5\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"hh':'mm':'ss\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"00:00:00\"}}}",
                    "defaultDisplayName": "Timespan Double",
                    "dataType": "TimeSpan",
                    "isLocked": false,
                    "storageDataType": "INT",
                    "isDerived": false
                }
            ],
            "defaultDisplayName": "Diff Output Types",
            "includeUsedColumnsInFormulaHash": false,
            "isLocked": false,
            "lockBuiltInColumns": false,
            "lockParameters": false,
            "supportIntervals": false,
            "supportTimezone": true
        },
        {
            "name": "WithFormulas",
            "mergeColumns": [],
            "defaultColumns": [],
            "defaultClientSortingColumns": [],
            "metadata": "{\"request\": {\"methodType\": \"GET\", \"query\": \"v4/spreadsheets/1KBQtDsHI1XkaVW8fNRhtSIuonUW3x7u33KlkRIqhUQY/values/WithFormulas!A1:C10\"}, \"rootPath\": \"values\", \"isPivotArray\": true }",
            "parameters": [],
            "columns": [
                {
                    "name": "Numbers",
                    "metadata": "{\"data\": {\"path\": \"0\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Numbers",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "Letters",
                    "metadata": "{\"data\": {\"path\": \"1\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Letters",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                },
                {
                    "name": "Formula",
                    "metadata": "{\"data\": {\"path\": \"2\"}}",
                    "clientSettings": "{\"gridColumn\" : {\"widthRatio\": 50, \"presentationType\": \"Alphanumeric\", \"presentationTypeSettings\": { \"displayFormat\": \"{0}\", \"horizontalAlignment\": \"Left\", \"customNullValue\": \"\"}}}",
                    "defaultDisplayName": "Formula",
                    "dataType": "Text",
                    "isLocked": false,
                    "storageDataType": "NVARCHAR(255)",
                    "isDerived": false
                }
            ],
            "defaultDisplayName": "With Formulas",
            "includeUsedColumnsInFormulaHash": false,
            "isLocked": false,
            "lockBuiltInColumns": false,
            "lockParameters": false,
            "supportIntervals": false,
            "supportTimezone": true
        }
    ],
    "kpiCalculationFunctions": []
}
```