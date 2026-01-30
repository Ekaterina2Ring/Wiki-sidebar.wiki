[[_TOC_]]

# SetArithabortOn
Recommended value v connector settings je true, ale defaultuje se na false + nastavuje se pouze pro main DbAccess, ale ne pro ty vytvarene kvuli multithreadingu
TODO: prozkoumat zda to ma vyznam, eventualne uplne odstranit/nastavit na true vsude

# RowVersionNumber 
Bylo by dobre zacit pouzivat pro enumeration, journal a caching tabulky neco jako ma DW pro KpiCalculationRowVersionNumber a GridCalculationRowVersionNumber... duvod je, ze pokud se nezmenili enums, tak neni treba posilat params do DW, vytahovat do Ucce store atd, pokud se nezmenili journal, tak neni treba pocitat caching... teoreticky useful pro SDK connectory s db

# GroupsOf
Table-Valued parameter pro groupsOf / splitovali groupy uz v sharovany SP, aby se mohla pouzit inline function

# Caching - SqlParametry
Cachovani pripravenych SqlParameteru (Ucce musi resetovat po zmene storu - SequenceEqual), IntersectBy (.NET6), Array / List / ILookup

# Setting Journal Data History
Ma nejaky vyznam mit vetsi nez minimum required?
TODO: Nema, je to z historickych duvodu, do SDK konektrou bych toto nastaveni odstranila

# Post Processing - dbo.OptimizeIndexes 
Ve velkych prostredich je potreba tuto proceduru poustet separatne od konektorove lupy, pak je zase slozite to cele z lupy odstranit. 
Asi by bylo lepsi mit nejake nastaveni, ktere toto vyradi bez dalsiho zasahu do databaze.

# AgentsInMemory
### Problem
prozkoumat vypocet AgentsInMemory - v Cosco je pomalejsi "nova" verze vypoctu nez stara (ukladani dat do konektorove tabulky a presun dat do DW hromadne pro vsechny agentske gridy)

### Pruzkum od Jirky
Toto se prevdepodobne bude muset prozkoumat primo u Costca (az se bude delat upgrade)...
Vypocet u mne trva +- stejne jak pro puvodni verzi, tak pro novou (na Costco backupu)
Rozdil mezi puvodni a novou verzi je ten, ze se pouziva table v connector db misto temp table
Table neni indexovany (temp table taky nebyl), takze INSERT by mel byt co nejrychlejsi muze byt - https://use-the-index-luke.com/sql/dml/insert
Costco pouziva Always On Availability Groups a Synchronous-commit mode - https://learn.microsoft.com/en-us/sql/database-engine/availability-groups/windows/availability-modes-always-on-availability-groups?view=sql-server-2017#SupportedAvModes
Temp table existuje v tempdb, ktera neni synchronizovana, ale table v connector db se synchronizuje
Proc je novy vypocet pomalejsi...
Teoreticky je to kvuli tomu, ze se INSERT musi provest 2x, jednou na primary a pak na kazde secondary (nevim, kolik jich maji, myslim, ze jich muze byt vic jak 1)
Teoreticky je to kvuli tomu, ze SQL spatne odhadne pocet radku k insertu a priradi query malo memory
Vice mne nenapada... prirazovani malo memory by mohlo byt vyreseno tim, ze se ted pouzivaji inline table functions

Also, ta synchronizace bude jeden z duvodu, proc caching a datacollect bude trvat dele, nez je ocekavano => asi by stalo nekdy v budoucnu prozkoumat vice, jak poresit tento SQL Server setup, protoze connectoru data loss nevadi (myslim), jenom bude prvni iterace pomalejsi a toto bude relativne castej setup (pokud ma zakaznik HA)
+
By mozna stalo za to, tento setup udelat u nas, ze 1 db bude na magnim a druha na modim, kvuli perf testovani