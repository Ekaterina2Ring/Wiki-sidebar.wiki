## Prekvizity pro Hybrid mode:
1. Vygenerovat balík `npm run createInstallationPackage_cloud-remote`
2. Rozbalit balík a nahrát do cloud DW Ucce manifest [Cloud DW](https://github.com/2Ring/dwconnectors/wiki/DW_!NEW)

## Nastavení dCloud:
1. Zapnout session: [dCloud session](https://dcloud2-lon.cisco.com/dashboard/sessions)
2. View session: 
* Připojení VPN: Přejít na Info -> Cisco Secure Client Credentials a použít pro AnyConnect VPN 
* Připojení Remote Desktop: Vyhledat v Documentation -> Setup Guide info pro AW-HDS: IP, user, password pro použití v Remote Desktop
3. Nastavení DB uživatele v dCLoud:
T-SQL skript spustit přes SSMS pod DCLOUD\Administrator na serveru CCEDATA / 198.18.133.11.

**Přepsat LoginPassword ve skriptu!**

<details>
  <summary>T-SQL skript pro nastavení uživatele</summary>

```
/* 
  Create/ensure SQL login + map to users in UCCE DBs and grant read access.
  Run as sysadmin (e.g., DCLOUD\Administrator) on CCEDATA SQL Server.

  Edit:
    - @LoginName
    - @LoginPassword (only used when login doesn't exist)
*/

SET NOCOUNT ON;

DECLARE @LoginName sysname = N'DW_920_Ucce_Application';
DECLARE @LoginPassword nvarchar(128) = N'*****'; -- TODO: set a password

DECLARE @dbs TABLE (DbName sysname);
INSERT INTO @dbs (DbName) VALUES (N'pcce_awdb'), (N'pcce_hds');

-----------------------------------------------------------------------
-- 1) Ensure LOGIN exists (server-level)
-----------------------------------------------------------------------
IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = @LoginName)
BEGIN
    DECLARE @sql nvarchar(max) =
        N'CREATE LOGIN ' + QUOTENAME(@LoginName) + N' WITH PASSWORD = ' + QUOTENAME(@LoginPassword,'''') + N', CHECK_POLICY = OFF, CHECK_EXPIRATION = OFF;';
    PRINT N'Creating login: ' + @LoginName;
    EXEC (@sql);
END
ELSE
BEGIN
    PRINT N'Login already exists: ' + @LoginName;
END

-----------------------------------------------------------------------
-- 2) For each DB: ensure USER exists + grant roles (db-level)
-----------------------------------------------------------------------
DECLARE @db sysname;

DECLARE db_cursor CURSOR LOCAL FAST_FORWARD FOR
SELECT DbName FROM @dbs;

OPEN db_cursor;
FETCH NEXT FROM db_cursor INTO @db;

WHILE @@FETCH_STATUS = 0
BEGIN
    DECLARE @sql2 nvarchar(max) = N'
USE ' + QUOTENAME(@db) + N';
SET NOCOUNT ON;

-- Ensure database exists (defensive)
IF DB_ID(N' + QUOTENAME(@db,'''') + N') IS NULL
BEGIN
    PRINT N''Database not found: ' + @db + N''';
    RETURN;
END

-- Ensure USER exists in this DB
IF NOT EXISTS (SELECT 1 FROM sys.database_principals WHERE name = N' + QUOTENAME(@LoginName,'''') + N')
BEGIN
    PRINT N''Creating user in ' + @db + N': ' + @LoginName + N''';
    CREATE USER ' + QUOTENAME(@LoginName) + N' FOR LOGIN ' + QUOTENAME(@LoginName) + N';
END
ELSE
BEGIN
    PRINT N''User already exists in ' + @db + N': ' + @LoginName + N''';
END

-- Grant db_datareader
IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members rm
    JOIN sys.database_principals r ON r.principal_id = rm.role_principal_id
    JOIN sys.database_principals m ON m.principal_id = rm.member_principal_id
    WHERE r.name = N''db_datareader'' AND m.name = N' + QUOTENAME(@LoginName,'''') + N'
)
BEGIN
    PRINT N''Adding to db_datareader in ' + @db + N': ' + @LoginName + N''';
    ALTER ROLE [db_datareader] ADD MEMBER ' + QUOTENAME(@LoginName) + N';
END
ELSE
BEGIN
    PRINT N''Already in db_datareader in ' + @db + N': ' + @LoginName + N''';
END
';

    EXEC (@sql2);

    FETCH NEXT FROM db_cursor INTO @db;
END

CLOSE db_cursor;
DEALLOCATE db_cursor;

PRINT N'Finished.';
```

</details>

## Připojení konektoru:
1. Nainstalovat DB a servisu pro Ucce: Použít IP, DB a uřivatele nastaveného přes SSMS v dCloud: 
<img width="461" height="66" alt="image" src="https://github.com/user-attachments/assets/d2bfa931-3e02-4ad7-a722-63794555ab1c" />

2. Vytvořenou DB, uživatele a vygenerované heslo při instalaci servisy použít v Database connection settingu konektoru: př.: dw_2508_Ucce, dw_2508_Ucce_Application, *****, do settingu Linked servers: např. Linked server 198.18.133.11, Database: pcce_awdb

## Generování test dat:
Připojení Remote Desktop na wkst1 a spustit Start Call simulator script

<img width="287" height="299" alt="image" src="https://github.com/user-attachments/assets/e2225c27-4c71-49c9-b72b-458fcee75a0b" />


## Troubleshooting:
1. ERR: Server nodes are not available.

* V SSMS spustit proceduru [dataCollection].[CheckClusterState] s parametry podle nastaveni:
<details>
  <summary>CheckClusterState procedura</summary>

```
USE [dw_2508_Ucce];
GO

DECLARE @rv int;

EXEC @rv = [dataCollection].[CheckClusterState]
     @linkedServerNode = N'198.18.133.11',
     @journalDbForNode = N'pcce_awdb',
     @resolvingTable   = N'Termination_Call_Detail';

SELECT @rv AS ReturnValue;
GO
```

</details>

* Ověřit v tabulce [dataCollection].[ClusterState] zaznam, ze nod je available
