## Popis
vyzkouset / opravit situaci, kdy se neni spravne opravneni na tabulky v API -> ocekavany vysledek je Unauthorized 

otazky, ktere je potreba zodpovedet:

vychozi situace:

uzivatel (bez opravneni) + Basic autorizace (eventualne jaka minimalni opravneni jsou treba, aby vubec dostaval odpovedi z API)
uzivatel (bex opravneni) + OAuth autorizace
admin + Basic autorizace
admin + OAuth autorizace
A pro kazdeho (chovani API, chovani konektoru)

chovani v soucasnem nastaveni (to defualtni ACL)
co se stane, kdyz se zmeni defaultni ACL na cele aplikaci, respektive nastavi nejake, kde neni pristup do pouzivanych tabulek
co se stane, kdyz se zmeni defaultni ACL pouze na jednotlivych edpointech
jak pridat/odebrat opravneni na konkretni tabulky a co se pak stane, respektive jsou pozadavky, kdy zakaznik nechce mit opravneni pro aplikaci na task tabulce, ale bude mit poravneni napr. na incident a problem.
co se stane, kdyz se na aplikaci vypne autorizace

## General info

Exists Access Control (ACL) on tables and ACL on Rest API. Access control on tables grant access to tables (not apis). So when using APIs, user with no Access Control rights still can access those tables throug it. ACL on Rest API is meant to control which user has access to APIs, but by default scripts do not check permissions even with ACL on.

Access Control on Rest API is regulated by Scripted REST External Default. (found in System Security -> Access Control (ACL))
If we want to manipilate access control explicetely (distinguish on internal/external users (as for Contact, for example)), we need [Explicit Roles Plugin](https://www.servicenow.com/docs/bundle/yokohama-platform-security/page/administer/contextual-security/concept/explicit-roles.html).

## Minimal user permission to access API:

1. Scripted REST External Default ACL: user which has no roles, no groupes, but is active.
2. Custom ACL: User needs role from custom ACL setting or being admin. But! By default all scripted REST API in SNOW do not look onto the access of the user. So we need to explicitely tell the Scripted REST API to do so. By default REST API is accessible due to user being system user (or internal).
3. API Access Policies: requires an auth method submitted in the policy. Can be added not per app, but per path (parameters, task, aggregate or whatever general path you have).

## Source:

[Access controls](https://www.youtube.com/watch?v=vpRf5eRc8ZI&list=PLrhqGp3sUzhvrPxGcTawhMl6v49ACCTlG&index=14)
[Enforcing Tables ACLs](https://www.youtube.com/watch?v=PsYn82ExutY&list=PLrhqGp3sUzhvrPxGcTawhMl6v49ACCTlG&index=15)

## Privileges:
1. Cross privilege 
2. Endpoint ACL
3. Script ACL


## How to set up ACL on REST API
1. Open ServiceNow Studio and your app.
2. Add file
3. Choose Access Control from the list
4. Set up your Access Control with what you need:
[[/.attachments/image-86362eb9-5f11-4478-815f-b31f2775977b.png|image.png]]

> Note: [How to set up ACLs is written here](https://www.servicenow.com/docs/bundle/yokohama-platform-security/page/administer/contextual-security/concept/exploring-access-control-list.html)

## Tests

### 1. Default ACL on *Script* + Default ACL on *endpoint*
Every active user has access:
[[/.attachments/image-c45e54c6-6dd0-49fa-ad3a-e091dc5562b9.png|image.png]]
No auth: 
[[/.attachments/image-ee53205e-26f3-499f-95c4-3961e29f4237.png|image.png]]
No auth before requesting with active user: 
[[/.attachments/image-ffd6f792-580c-4603-bc52-b09a76cf0adf.png|image.png]]


### 2. Default ACL on *Script* + ACE User - REST Endpoint on *endpoint*

No auth: 
[[/.attachments/image-ffd6f792-580c-4603-bc52-b09a76cf0adf.png|image.png]]
Admin or user with permiossions:
[[/.attachments/image-dd23e12b-b0cb-41b2-8a01-b40d27cf46de.png|image.png]]
User without permnissions:
[[/.attachments/image-01d14a1f-a797-482f-ad45-f463c4a00c05.png|image.png]]


### 3. ACE User - REST Endpoint on *Script* + Default ACL on *endpoint*

Admin or user with permiossions / User without permissions:
[[/.attachments/image-dd23e12b-b0cb-41b2-8a01-b40d27cf46de.png|image.png]]
No auth: 
[[/.attachments/image-ffd6f792-580c-4603-bc52-b09a76cf0adf.png|image.png]]

### 4. Case 3 (ACE User - REST Endpoint on *Script* + Default ACL on *endpoint*) + Cross scope privilege (task table denied in global)
All users: 
[[/.attachments/image-db4c70a1-c433-479b-96ac-93477ee00d9d.png|image.png]]

#### other use case (Scope is app):
[[/.attachments/image-4a9955e9-1df7-434f-b3dc-6b18ffee7c1d.png|image.png]]
All users:
[[/.attachments/image-db4c70a1-c433-479b-96ac-93477ee00d9d.png|image.png]]




