[[_TOC_]]

Resources:
[Skill](https://help.webex.com/en-us/article/n5595zd/Webex-Contact-Center-Setup-and-Administration-Guide#Cisco_Generic_Topic.dita_886a3ba6-94ee-447c-bee7-fe4dc369131d)
[Skill Profile](https://help.webex.com/en-us/article/n5595zd/Webex-Contact-Center-Setup-and-Administration-Guide#Cisco_Task.dita_3550d971-9a07-4bda-b232-e85190cd7be3)
[Skill-based Routing](https://help.webex.com/en-us/article/n5595zd/Webex-Contact-Center-Setup-and-Administration-Guide#Cisco_Task.dita_df355edc-47d9-4587-90bd-ea139dc619e7)

Setup TLDR:
1. Vytvori se Skills
1. Vytvori se Skill Profile
1. Na Skill Profile se assignou Skills a jejich values
1. Skill Profile se prida na User nebo Team
1. Vytvori se Skill-based Queue
1. Na Queue se prida Call Distribution Group (Team)
1. Ve Flow (IVR Script) se nastavi Skill requirementy pro Queue action

# Setup
## Skills
Admin URL: https://admin.webex.com/wxcc/user-mgmt/skills

Narozdil treba od Uccx, kde existuje pouze jeden typ Skillu, na Wxcc jsou 4.

| Type | Description |
|--|--|
| Text | A free-form text skill that must be matched exactly. For example, you might define a skill named Extension that will let you route a call to a specific agent’s extension number based on digits entered by the caller in response to a prompt. The text value can include up to 40 characters, including spaces. |
| Proficiency | Can have a value ranging from 0 to 10 that represents the agent’s level of expertise in the skill. For example, you might define a skill for each language that your agents speak. |
| Boolean | Can have the value of True or False to indicate whether or not the agent has the skill. For example, you might define a skill named PremierService to ensure that your most valuable customers get the best service. Your most experienced agents can be assigned a value of True, and your least experienced agents can be assigned a value of False. |
|Enum | A named set of predefined values. For example, a skill named Line of Business might have a set of three values: Sales, Service, and Billing. Each value can include up to 20 characters, including spaces. |

## Skill Profile
Admin URL: https://admin.webex.com/wxcc/user-mgmt/skill-profiles

Skill Profile je seznam Skillu, ktere Agent bude mit, kdyz bude mit prirazeny dany Skill Profile. Kazdy vybrany Skill na Skill Profile musi mit definovanou hodnotu, e.g. proficiency level pro Proficiency type Skill.

[[/.attachments/image-eb4a6cec-d529-48cf-8740-c9ec7f5a0801.png|image.png]]

Skill Profile muze byt prirazeny bud primo na Agenta nebo na Team. Pokud je prirazeny na Team, tak kazdemu Agentovi, ktery je prave ted prihlaseny do tohoto Teamu (Agent muze byt prihlaseny pouze v jednom Teamu), se implicitne priradi Skill Profile, pokud uz nema nejaky prirazeny explicitne.

## Queue
Admin URL: https://admin.webex.com/wxcc/customer-experience/queues

Skill-based Queue se lisi od normalni pouze v Queue Routing Type, kde je nastaveno `Skill Based`, jinak funguji uplne stejne, i.e. pouzivaji Call Distribution Groups (Teams), pro pool available Agentu. To znamena, ze Skill neni nijak associovany s Queue.

[[/.attachments/image-18c19e78-a085-4a72-af77-c2f73bb3cf4c.png|image.png]]

## Flow
Admin URL: https://admin.webex.com/wxcc/customer-experience/routing-flows/flows

Tuto se nastavuji Skill requirements pro danou Queue, resp. nastavuji se pro Queue Contact Action, pokud se vybere Queue, ktera je Skill-based. To znamena, ze 'Queue' muze mit ruzne Skill requirementy, protoze v kazdem flow muzou byt jine + existuje 'Skill Relaxation' feature, ktera umoznuje zmenit Skill requirementy za urcitych podminek.

[[/.attachments/image-59dfaa48-1097-4544-8d8a-0b2e131f21f2.png|image.png]]

## Channel
Admin URL: https://admin.webex.com/wxcc/customer-experience/channels

Jedna se o Entry Point (dunno proc tomu rikaji Channel). Tuto se nastavuje Flow.

[[/.attachments/image-75618cdc-c841-4f81-acfc-6fe0b4f6d71c.png|image.png]]

# Dev
## Skills
Daji se zjistit pomoci `GET` requestu na `https://api.wxcc-eu2.cisco.com/organization/fb1fa834-55ec-4a3f-bccc-c6d18817db9d/v2/skill`.
Dulezite fieldy jsou `id`, `name`, `skillType` a pro `ENUM` type aj `enumSkillValues`

[[/.attachments/image-851b53dc-1f90-4fd8-95d0-eb6d440c6837.png|image.png]]

## Skill Profile
Da se zjistit pomoci `GET` requestu na `https://api.wxcc-eu2.cisco.com/organization/fb1fa834-55ec-4a3f-bccc-c6d18817db9d/v2/skill-profile`.
Tu je treba davat pozor na to, ze `ENUM` type Skills maji separatni collection.

[[/.attachments/image-db1f0d91-92fd-41a4-bce9-b5748ba5a883.png|image.png]]

Skill Profiles associovane na Agenta zjistime pomoci `GET` requestu na `https://api.wxcc-eu2.cisco.com/organization/fb1fa834-55ec-4a3f-bccc-c6d18817db9d/v2/user`.
Skill Profiles associovane na Team zjistime pomoci `GET` requestu na `https://api.wxcc-eu2.cisco.com/organization/fb1fa834-55ec-4a3f-bccc-c6d18817db9d/v2/team`.

Note: To, ze Agent ma available Team, ktery ma Skill Profile, neznamena, ze ho ma i Agent ani kdyz zadny explicitne prirazeny profile nema. Agent do toho Teamu musi byt prave prihlaseny (melo by jit zjistit pomoci Webhooku).