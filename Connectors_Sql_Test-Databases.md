
##IBM DB2 (gelbin.2ring.cz)
Connection string
```
Database=SAMPLE;User ID=DB2INST1;Password=password;Server=gelbin.2ring.cz:50000
```
[[/.attachments/image-d339cd1f-e5f6-40ff-930f-de00ee1f5c91.png|image.png]]

##MySql (gelbin.2ring.cz)
Connection string
```
Server=gelbin.2ring.cz;Database=Sql_Connector_Source;User Id=root;Password=password
```
[[/.attachments/image-5ff6f7a5-c92b-4d8a-aec6-ff2692a6559e.png|image.png]]

##PostgreSQL (gelbin.2ring.cz)
Connection string
```
Host=gelbin.2ring.cz;Port=5432;Database=dvdrental;Username=postgres;Password=password
```
[[/.attachments/image-63d94c32-c616-49c8-9e75-96f98161241e.png|image.png]]

##SQLite (local file)
```
Data Source=...DWConnectors/Build/Sdk/Sql/Testing/Database/SQLite/Sql_Connector_Source.db
```
[[/.attachments/image-a009c9f3-bd7a-43d6-8c5e-764d4a6ebd86.png|image.png]]

##ORACLE (gelbin.2ring.cz)

Connect through Putty to gelbin.2ring.cz
Username: administrator
Password: ring2Admin

Run
```
kubectl exec -it -n oracle oracle(press TAB to autocomplete pod id) -- bash
```
then run
```
container-entrypoint.sh
```
[[/.attachments/image-af08064c-db68-46e8-8b8e-6a643f9b6909.png|image.png]]

Connection String:
```
"Data Source=gelbin.2ring.cz;User Id=CONNECTOR;Password=password;";
```
### Oracle SQL Developer

[[/.attachments/image-90362098-357e-47bf-89c6-2125f3209d9a.png|image.png]]

###DBeaver Settings:
```
Host: gelbin.2ring.cz
Databse: XE (or XEPDB1)
Username: SYS
Role: SYSDBA
Password: password
```
[[/.attachments/image-e0955dd0-9d85-463b-a521-297f1d90616a.png|image.png]]

[[/.attachments/image-896d30cc-fa97-48d7-8faf-dab1baf066c8.png|image.png]]

SYS user has right to create schemas and tables but cannot insert data...

In solution is a script for creating tables and inserting data.
```
DWConnectors\Build\Sdk\Sql\Testing\Database\Oracle
```

## Azure MSSQL (devlbc.database.windows.net)

**Database Connection**
Provider: Azure SQL
Server: devlbc.database.windows.net
Port: 1433
Database: devlbc

**Database Connection Azure**
Authentication Type:  Active Directory Service Principal
Client Id: 88070320-3718-4fd4-81b1-33965b757b9b
Client Secret: _ask Dita_
Tenant Id: 8ec2954a-dbd9-4124-a0fb-f61438eb2fa2

**Parameters Metadata Examples**
```
{"sourceTable": "Agents", "sourceColumnName": "Name", "sourceColumnValue": "Id"}
```
```
{"sourceTable": "Queues", "sourceColumnName": "Name", "sourceColumnValue": "Id"}
```
**Grid Examples**
https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_git/DWConnectors?version=GBmaster&path=/Build/Sdk/Sql/Testing/ManifestsPartial/Grids

[[/.attachments/image-e8a5198a-28b8-41e2-9817-f6e913e9082a.png|image.png]]

## Azure Postgres (devlbc.postgres.database.azure.com)

Host=devlbc.postgres.database.azure.com; 
Database=postgres
Port=5432;
User=sqladmin
Password=_ask Dita_ 

[[/.attachments/image-6d1e9e34-436c-4a09-be3f-2cb9716b3377.png|image.png]]

or 
[[/.attachments/image-3cfa2cb8-72ac-403a-bc26-42398c2473d1.png|image.png]]

**Tables**

| table_name                | column_name           | data_type                   |
|---------------------------|----------------------|-----------------------------|
| agent_current_statistics  | agent_id             | uuid                        |
| agent_current_statistics  | state                | text                        |
| agent_current_statistics  | duration             | integer                     |
| agent_current_statistics  | total_not_ready_time | time without time zone      |
| agent_current_statistics  | active_since         | timestamp without time zone |
| agent_skill_map           | agent_id             | uuid                        |
| agent_skill_map           | skill_id             | integer                     |
| agent_skill_map           | level                | integer                     |
| agent_statistics          | agent_id             | uuid                        |
| agent_statistics          | offered              | integer                     |
| agent_statistics          | handled              | integer                     |
| agent_statistics          | abandoned            | integer                     |
| agents                    | id                   | uuid                        |
| agents                    | name                 | text                        |
| agents                    | team_id              | integer                     |
| group_statistics          | id                   | uuid                        |
| group_statistics          | name                 | text                        |
| group_statistics          | stat1                | integer                     |
| group_statistics          | stat2                | integer                     |
| group_statistics          | stat3                | double precision            |
| group_statistics          | stat4                | integer                     |
| group_statistics          | stat5                | timestamp without time zone |
| group_statistics          | stat7                | bigint                      |
| group_statistics          | stat6                | time without time zone      |
| queue                     | id                   | uuid                        |
| queue                     | name                 | character varying           |
| queue_current_statistics  | queue_id             | uuid                        |
| queue_current_statistics  | in_queue             | integer                     |
| queue_current_statistics  | longest_waiting      | integer                     |
| queue_statistics          | queue_id             | uuid                        |
| queue_statistics          | offered              | integer                     |
| queue_statistics          | handled              | integer                     |
| queue_statistics          | abandoned            | integer                     |
| queue_statistics          | abandoned_in_sl      | integer                     |
| queue_statistics          | service_level        | double precision            |
| queues                    | id                   | uuid                        |
| queues                    | name                 | text                        |
| skills                    | id                   | integer                     |
| skills                    | name                 | text                        |
| teams                     | id                   | integer                     |
| teams                     | name                 | text                        |
| v_agent_states            | name                 | text                        |
| v_agent_states            | agent_id             | uuid                        |
| v_agent_states            | state                | text                        |
| v_agent_states            | duration             | integer                     |
| v_agent_states            | total_not_ready_time | time without time zone      |
| v_agent_states            | active_since         | timestamp without time


