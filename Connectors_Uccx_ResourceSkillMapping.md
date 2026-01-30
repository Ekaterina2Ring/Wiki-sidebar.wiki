
# Problem
Tabulka ResourceSkillMapping, ktera je potrebna, aby se zjistilo, do jakych CSQs agent patri, se stahuje o ne-mala zakazniku pomalu.

Soucasna query:
```sql
SELECT DISTINCT
    resourceskillmapid AS resourceSkillMapID, skillid AS skillID, active AS active, competencelevel AS competenceLevel
FROM
    OPENQUERY([uccx125su1.2ring.cz], ' SELECT resourceskillmapid, skillid, active, competencelevel FROM (
SELECT
    rsm.resourceskillmapid,
    rsm.skillid,
    res.active,
    rsm.competencelevel
FROM
    informix.resourceskillmapping rsm, informix.resource res
WHERE
    rsm.resourceskillmapid = res.resourceskillmapid
    AND
    res.profileid = 1
    AND
    rsm.profileid = 1
    AND
    res.active = ''t''
)')
```

# What we know
1. Soucasna query uz je optimalni, pokud nas zajima, jake skilly maji aktivni resources a chceme stahovat nejmensi mnozstvi dat
   Note: Teoreticky by slo lehce optimalizovat u vetsiny zakazniku, ze by se odstranilo `profileid` ve WHERE clause (99% zakazniku ma `profileid = 1`)
2. Pokud se agentovi neco zmeni (e.g. prida nebo odebere skill, zmeni competence level pro skill, etc.), jeho resource record se da jako inactive a vytvori se mu novy, s novym `resourceskillmappingid` (ktery je o 1 vetsi, pravdepodobne je to IDENTITY type sloupec)
3. Stare zaznamy v `resourceskillmapping` se zanechaji a pridaji se nove

# Proposed Solution
Stahovat ResourceSkillMapping ve stylu journal tabulek, i.e. prvni iteraci stahnout vsechno a pak dotahovat jenom to, co nam chybi na zaklade `resourceskillmappingid` a jednou za den (kdyz se cisti journal data), z tabulky odstranit zaznamy, ktere nepotrebujeme, aby zbytecne nenarustala. K odstraneni dat se muze pouzit bud existujici openquery nebo jeji alternativa na nasich tabulkach.

Example query:
```sql
DECLARE @maxResourceSkillMapId INT

SELECT @maxResourceSkillMapId = MAX(resourceSkillMapID) FROM enumeration.ResourceSkillMapping

SELECT DISTINCT
    resourceskillmapid AS resourceSkillMapID, skillid AS skillID, active AS active, competencelevel AS competenceLevel
FROM
    OPENQUERY([uccx125su1.2ring.cz], '
        SELECT resourceskillmapid, skillid, active, competencelevel
        FROM informix.resourceskillmapping
        WHERE
            resourceskillmapid > ' + @maxResourceSkillMapId + '
            AND
            profileid = 1
)')
```

Toto by melo zajistit, ze budeme mit v nasich tabulkach vsechny potrebne data, ale query na Uccx db bude jednodusi (zadny join) a za behu connectoru se bude tahat min dat (ve vetsine iteraci 0).
Nevyhoda je, ze nase tabulka, bude obshahovat vice dat nez se soucasnym resenim, ale to by nemel byt nejaky velky problem.