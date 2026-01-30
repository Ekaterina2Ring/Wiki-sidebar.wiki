## Permissions

Od SQL 2022 jsou upravena prava, meli byt vic podrobnejsi z duvodu security. Viz
https://azureaggregator.wordpress.com/2022/09/29/revamped-sql-permission-system-for-principle-of-least-privilege-and-external-policies-internals-4/
V clanku pisou:
_"The VIEW SERVER STATE permission was split into 2 new permissions:
VIEW SERVER PERFORMANCE STATE and VIEW SERVER SECURITY STATE"_

Funkce [dbo].[GetActiveSessionsCount], dela SELECT z `sys.dm_exec_sessions`, ta podle Microsoft dokumentace (https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-views/sys-dm-exec-sessions-transact-sql?view=sql-server-ver16)

nove od SQL 2022 potrebuje pouze VIEW SERVER PERFORMANCE STATE permission.

[[/.attachments/image-e4f9b9b5-459e-4a4c-847c-ff22adf20c1c.png|image.png]]

### TODO:
Az se budou delat permissions, tak aplikacnimu uzivateli (DW_882_Ucce_Application) zmenit prava z VIEW SERVER STATE na VIEW SERVER PERFORMANCE STATE, aby jsem nedavali uzivateli vetsi prava nez potrebuje.