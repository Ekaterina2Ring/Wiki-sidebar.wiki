# Azure MS SQL


Azure SQL je cloudová verze MS SQL Serveru provozovaná jako služba. Servery, zálohy, aktualizace, vysokou dostupnost – zajišťuje Microsoft. T-SQL struktura je stejná. 

## Varianty:
Azure SQL Database – jedna izolovaná databáze
Azure SQL Managed Instance – víc jako klasický server, podpora agentů, Linked Serverů

## Použití v konektorech:
Zápis a čtení dat přes connection string
Analytické/reportovací účely
Sdílení dat mezi platformami (Amazon, ServiceNow, WxCC, CRM...)

## Azure SQL vs MS SQL Server (on-prem)
| Kategorie           | Azure SQL Database (PaaS)                                      | MS SQL Server (On-Premises)                      |
|---------------------|------------------------------------------------------|--------------------------------------------------|
| Provoz              | Plně spravováno (PaaS)                                | Vlastní správa, patchování, zálohy               |
| Přístup             | Pouze SQL Auth / AAD                                 | Windows Auth, Mixed mode                         |
| Connection string   | `Encrypt=True`, `tcp:*.database.windows.net`         | Často bez šifrování, `localhost\INSTANCENAME`    |
| Bezpečnost          | Role-based, šifrované spojení, žádný sysadmin        | Lokální administrátorská práva                   |
| Kódování a syntaxe  | T-SQL, většinou beze změny                           | Plná kontrola, custom CLR                        |
| Škálování           | Elastic Pools, DTU, vCore                            | Manuální navýšení výkonu                         |
| Limity              | Některé funkce zakázány (xp_cmdshell, Agent, ...)    | Plná dostupnost všech modulů                     |
| Ceny                | Pay-as-you-go                                        | Licence + Hardware                               |

### Azure MS SQL
Neumožňuje `Integrated Security=True`, vyžaduje šifrované spojení.
<pre>
Server=tcp:my-sql-db.database.windows.net,1433;
Initial Catalog=contactcenter;
User ID=cc_reader;
Password=StrongPassword123!;
Encrypt=True;
TrustServerCertificate=False;
</pre>

### MS SQL Server
<pre>
Server=localhost\SQLEXPRESS;
Initial Catalog=contactcenter;
Integrated Security=True;
</pre>

### MS SQL Server
<pre>
-- Krok 1: vytvoření serverového loginu
CREATE LOGIN cc_reader WITH PASSWORD = 'StrongPassword123!';

-- Krok 2: vytvoření uživatele v databázi
USE ContactCenter;
CREATE USER cc_reader FOR LOGIN cc_reader;

-- Krok 3: přiřazení role pouze pro čtení
ALTER ROLE db_datareader ADD MEMBER cc_reader;
</pre>

### Azure MS SQL
<pre>
-- Přihlásíš se jako admin k databázi (např. "ContactCenter")

-- Vytvoření uživatele s heslem přímo v databázi
CREATE USER cc_reader WITH PASSWORD = 'StrongPassword123!';

-- Přiřazení role pro čtení
ALTER ROLE db_datareader ADD MEMBER cc_reader;
</pre>
