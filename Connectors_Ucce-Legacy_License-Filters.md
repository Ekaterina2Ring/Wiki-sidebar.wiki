# Call Types
## EN Simple version

When Call Type license filter is used, license usage is calculated by counting the number of logged in agents, who are associated with the specified Call Types. For an agent to be associated with a Call Type, they have had to handle a call with that Call Type in the last 24 hour period.

Uses tables
Termination_Call_Detail
Route_Call_Detail
Agent_Real_Time

----------------------------------------
## CZ Dev version


V **Ucce** neexistuje vazba **Agent-CallType** => nelze omezit licence pomoci **Call Types**. Teoreticky je mozne slozit vlastni vazby, ale takhle slozene vazby nebudou nikdy 100%.

[Soucasne Reseni](#solution-\\%233)

[Originalni Reseni](#solution-\\%231)
[Zamitnuta Alternativa](#solution-\\%232)

Note: Vsechny reseni pracuji pouze s daty za poslednich 24h, i kdyz to neni videt v ukazkach queries. To znamena, ze aby existovala dana **Agent-CallType** vazba, tak dany **Agent** musel zahandlovat alespon 1 hovor, ktery mel dany **Call Type**, za poslednich 24h.

## Solution \#1
Originalni reseni. Problem je, ze **[Agent].[PeripheralNumber]** != **Agent** **Extension** (alespon ne ve vsech **Ucce** configuraci) => **Nepouzitelne**

Simplified query:
```sql
-- Do NOT use Diff table
SELECT DISTINCT
  a.[SkillTargetID],
  rcd.[CallTypeID]
FROM
  [journal].[Route_Call_Detail] rcd
INNER JOIN
  [enumeration].[Agent] a
ON
  rcd.[Label] = a.[PeripheralNumber]
WHERE
  rcd.[Label] IS NOT NULL

-- Use Diff table
SELECT DISTINCT
  a.[SkillTargetID],
  rcd.[CallTypeID]
FROM
  [journal].[Route_Call_Detail_Diff] rcd
INNER JOIN
  [enumeration].[Agent] a
ON
  rcd.[Label] = a.[PeripheralNumber]
WHERE
  rcd.[Label] IS NOT NULL
```

## Solution \#2
Alternativa k [soucasnemu reseni](#solution-\\%233). Toto by teoreticky melo byt nejlepsi, protoze **[Termination_Call_Detail]** tabulka obsahuje vsechny potrebne informace a neni treba dohledavat **Agenty** podle **Extension**, ale nekteri lide s ni maji spatnou zkusenost a nechteji ji vyuzivat k vypoctum.

Note: Procedura zodpovena za slozeni **Agent-CallType** vazeb (**[dbo].[UpdateAgentCallTypeMember]**), toto reseni obsahuje, ale bez manualni zmeny se nikdy nepouzije

Simplified query:
```sql
-- Do NOT use Diff table
SELECT DISTINCT
  [AgentSkillTargetID],
  [CallTypeID]
FROM
  [journal].[Termination_Call_Detail]
WHERE
  [AgentSkillTargetID] IS NOT NULL
  AND
  [CallTypeID] IS NOT NULL

-- Use Diff table
SELECT DISTINCT
  [AgentSkillTargetID],
  [CallTypeID]
FROM
  [journal].[Termination_Call_Detail_Diff]
WHERE
  [AgentSkillTargetID] IS NOT NULL
  AND
  [CallTypeID] IS NOT NULL
```

## Solution \#3
Soucasne reseni. Oproti originalnimu reseni by melo spravne* joinout **Extension** na **Agenta**, pokud se pouzivaji **Diff** tabulky. Pokud se **Diff** tabulky nemaji pouzit, tak je treba vypocitat z **[Termination_Call_Detail]**, protoze:
- **Agent** muze byt momentalne odhlaseny => nebude v **[Agent_Real_Time]**
- **Agent** v **Ucce** nema dedikovanou **Extension** => **Agent-CallType** vazba by se mohla slozit spatne, pokud **Agenti** sharuji **Extensions**

Note: Pokud se nemaji pouzit **Diff** tabulky, tak se **[Termination_Call_Detail]** INNER JOINuje na **[Route_Call_Detail]**, aby byla existovala nejaka konzistence. **[Termination_Call_Detail]** by mel byt superset **[Route_Call_Detail]**.

Note: Pokud se maji pouzit **Diff** tabulky, tak se vazby muzou teoreticky slozit spatne, pokud by se mezi data collectama stalo nasledujici:
 - Agent A zahandluje call
 - Agent A se odloguje
 - Agent B se prihlasi a pouzije Extension Agenta A

Simplified query:
```sql
-- Do NOT use Diff table
SELECT DISTINCT
  tcd.[AgentSkillTargetID],
  tcd.[CallTypeID]
FROM
  [journal].[Termination_Call_Detail] tcd 
INNER JOIN
  [journal].[Route_Call_Detail] rcd
ON
  tcd.[RouterCallKeyDay] = rcd.[RouterCallKeyDay]
  AND
  tcd.[RouterCallKey] = rcd.[RouterCallKey]
WHERE
  tcd.[AgentSkillTargetID] IS NOT NULL
  AND
  tcd.[CallTypeID] IS NOT NULL
  AND
  rcd.[Label] IS NOT NULL
  AND
  rcd.[CallTypeID] IS NOT NULL

-- Use Diff table
SELECT DISTINCT
  art.[SkillTargetID],
  rcd.[CallTypeID]
FROM
  [enumeration].[Agent_Real_Time] art
INNER JOIN
  [journal].[Route_Call_Detail_Diff] rcd
ON
  art.[Extension] = rcd.[Label]
WHERE
  rcd.[Label] IS NOT NULL
  AND
  rcd.[CallTypeID] IS NOT NULL
```

## DataCollection Dependencies
- Procedura zodpovedna za slozeni **Agent-CallType** vazeb (**[dbo].[UpdateAgentCallTypeMember]**) ma v **[dataCollection].[PostProcessingStep_Source]** tabulce vyspecifikovane vsechny potrebne tabulky.
- Vsechny **Agent** a **Team** statistiky (pokud maji **callTypes** parameter), maji tuto proceduru v zavislostech (**[dataCollection].[GridCalculationFunctions_PostProcessingStep]** nebo **[dataCollection].[KpiCalculationFunctions_PostProcessingStep]**), protoze je treba vazeb, pokud by byla statistika filterovana (at uz kvuli pouzitemu license filteru nebo parameteru) podle **callTypes**.
- Vsechny **CallType** statistiky, maji tuto proceduru v zavislostech (**[dataCollection].[GridCalculationFunctions_PostProcessingStep]** nebo **[dataCollection].[KpiCalculationFunctions_PostProcessingStep]**), protoze je treba vazeb, pokud by byl pouziti license filter **callTypes** (kvuli license usage).

Note: Aby se stahovala **[journal].[Termination_Call_Detail]** tabulka, je potreba mit na connectoru enabled **Enable Termination Call Detail** setting. Toto neplati, pokud je pouzit license filter **callTypes**, protoze v tomto pripade se jeji stahovani nastavi na true funkce **[dataCollection].[GetEnabledTablesFromConfiguration]**.

Note: Idealne by bylo mit conditional stahovani i pokud je pouzit specificky parameter (**callTypes**) ve statistikach, ale toto momentalne neexistuje.

## Table Description
### Route_Call_Detail
**Description:** Whenever the system software receives a routing request, each row in this table records information about the routing request and the route the system software chooses for it. Therefore, the system generates a Route_Call_Detail record for every routing request it processes.
**Link:** https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cust_contact/contact_center/icm_enterprise/icm_enterprise_12_5_1/reference/guide/ucce_b_125-database-schema-handbook-for/ucce_b_125-database-schema-handbook-for_chapter_010.html#UCCE_RF_R434BE0D_00

### Termination_Call_Detail
**Description:** It contains information about handling each call at a peripheral. Therefore, the system generates a Termination_Call_Detail record for each call that arrives at a peripheral.
**Link:** https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cust_contact/contact_center/icm_enterprise/icm_enterprise_12_5_1/reference/guide/ucce_b_125-database-schema-handbook-for/ucce_b_125-database-schema-handbook-for_chapter_010.html#UCCE_RF_TC30F8B9_00
