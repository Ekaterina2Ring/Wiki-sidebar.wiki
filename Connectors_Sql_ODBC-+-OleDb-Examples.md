
# Testovani behu v loope
Selhani po case behu (40-50) pripojeni (loop)


| Source   | ODBC - DSN | ODBC  | OleDb |
|--|--|--|--|
| Excel    | :x: | :x: | :white_check_mark: |
| CSV      | :x: | :x: | :white_check_mark: |
| Informix | :white_check_mark: | - | - |
| MSSQL    | :white_check_mark: | - | - |


# Excel
Nutno mit ACE - Microsot Office nebo [Download Microsoft Access Database Engine 2016 Redistributable from Official Microsoft Download Center](https://www.microsoft.com/en-us/download/details.aspx?id=54920)

File: "C:\Projects\DWConnectors\Tests\Sdk\SqlTests\Data\TestExcel_Book_1.xlsx"

## ODBC Settings
Server: 
`DBQ=C:\Projects\DWConnectors\Tests\Sdk\SqlTests\Data\TestExcel_Book_1.xlsx;Driver={Microsoft Excel Driver (*.xls, *.xlsx, *.xlsm, *.xlsb)};ReadOnly=0`
nebo
`DSN=ExcelData` pokud je pridan ODBC Data Source v systemu (x64)

ostatni nastaveni prazdne nebo libovolne casti v libovolnem nastaveni

## OleDb Settings
Server: 
`Data Source=C:\Projects\DWConnectors\Tests\Sdk\SqlTests\Data\TestExcel_Book_1.xlsx`
Additional Connection Parameters
`Provider=Microsoft.ACE.OLEDB.16.0;Extended Properties="Excel 12.0 Xml;HDR=NO;IMEX=0"`

ostatni nastaveni prazdne nebo libovolne casti v libovolnem nastaveni)

## Parameter Metadata
```
{"sourceTable": "Sheet2$", "sourceColumnValue": "QueueId", "sourceColumnName": "QueueName"}
```

## Grid Metadata
GCF
```
{"type": "TABLE", "sourceTable": "Sheet1$"}
```

Columns
```
Name: {"sourceColumn": "Name"}
Numbers1: {"sourceColumn": "Numbers1" }
Numbers2: {"sourceColumn": "Numbers2" }
```

# CSV
Testovano s ACE (viz Excel)

## ODBC Settings
Server: `DSN=CsvData` (je nutne mit pridan ODBC Data Source v systemu (x64), Driver: Microsoft Access Text Driver)

## OleDb Settings
Server: `Data Source=C:\Projects\DWConnectors\Tests\Sdk\SqlTests\Data`
AdvancedConnectionStringSettings: `Provider=Microsoft.ACE.OLEDB.16.0;Extended Properties='text;HDR=Yes;FMT=Delimited'`

ostatni nastaveni prazdne nebo libovolne casti v libovolnem nastaveni)


## Parameter Metadata
```
{"sourceTable": "Queues.csv", "sourceColumnValue": "Id", "sourceColumnName": "Name"}"
```

## Grid Metadata

GCF
``
{"type": "TABLE", "sourceTable": "Statistics.csv"}
``

Columns
```
Name: {"sourceColumn": "Name"}
Numbers1: {"sourceColumn": "Values1" }
Numbers2: {"sourceColumn": "Values2" }
```

# Informix 
## ODBC Settings
Server: `DSN=uccx15.2Ring.cz`

## Parameter Metadata
```
{"sourceTable": "informix.contactservicequeue", "sourceColumnValue": "contactservicequeueid", "sourceColumnName": "csqname"}
```

## Grid Metadata
GCF: `{"type": "TABLE", "sourceTable": "informix.rtcsqssummary"}`

Columns
```
{"sourceColumn": "csqname"}
{"sourceColumn": "loggedinagents"}
{"sourceColumn": "availableagents"}
```

# MS SQL
## ODBC Settings
Server: `DSN=test_localhost`
Database: `DATABASE=SqlConnector; Trusted_Connection=Yes`
Additonal Connection String: `TrustServerCertificate=Yes;`

## Paramater Metadata
```
{"sourceTable": "Queues", "sourceColumnValue": "Name", "sourceColumnName": "Name"}
```

## Grid Metadata
GCF: `{"type": "TABLE", "sourceTable": "QueueCurrentStatistics" }`

Colmuns:
```
{"sourceColumn": "QueueName"}
```
