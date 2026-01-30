# OWASP - 2025
---

| **Chapter** | **Title**    | **Description** | Note |
| ----------- | -------------| ----------------| --- |
| **V1**      | **Encoding and Sanitization** | Ensures safe processing of untrusted data using encoding, escaping, and sanitization.  | web apps
| **V2**      | **Validation and Business Logic** | Verifies input validation, logic consistency, and protection against abuse.        | 
| **V3**      | Web Frontend Security | Secures browser-facing components like cookies, headers, and external content.             | 
| **V4**      | API and Web Service Security | Focuses on generic and protocol-specific (GraphQL, WebSocket) security.             |
| **V5**      | File Handling | Secure file upload, storage, and download.                  |     
| **V6**      | Authentication | Verifies password, multi-factor, and federated identity mechanisms.                               | 
| **V7**      | Session Management | Focuses on session security, timeouts, and termination controls.                             | 
| **V8**      | Authorization | Ensures secure access control design, including operation-level and role-based access.            | 
| **V9**      | Self-contained Tokens | Focuses on integrity and content of tokens (e.g. JWTs).                                   | 
| **V10**     | **OAuth and OIDC** | Guidance for client, server, and identity provider roles in OAuth/OpenID.                        | 
| **V11**     | **Cryptography** | Standards for secure encryption, hashing, key management, and randomness.                          | 
| **V12**     | **Secure Communication** | Use of TLS, HTTPS, and service-to-service encryption.                                      | 
| **V13**     | **Configuration** | Secure configuration of systems, secrets, and prevention of information leaks.                    | 
| **V14**     | **Data Protection** | >Protecting sensitive data at rest and in transit on both server and client.                    | 
| **V15**     | **Secure Coding and Architecture** | General practices for secure architecture and development.                       | 
| **V16**     | **Security Logging and Error Handling** | Requirements for audit logs, detection, and secure error management.        | 
| **V17**     | WebRTC | Security of real-time communications via TURN, media streams, and signaling.                             | 

---

:question: - nepouziva se, meli bysme zvazovat
:x: - netyka se nas
:exclamation: - tyka se nas

---


---
# V1 Encoding and Sanitization
Ověření správného zpracování vstupů

---

## V1.1 Encoding and Sanitization Architecture
Pri inputu se dekoduje jednou a hned jako prvni krok, pri vystupu se enkoduje jako final step.

:question: 1.1.1 - L2 - Pri inputu se dekoduje jednou a hned jako prvni krok
> Verify that input is decoded or unescaped into a canonical form only once, it is only decoded when encoded data in that form is expected, and that this is done before processing the input further, for example it is not performed after input validation or sanitization.

:question: 1.1.2  - L2 - Pri vystupu se enkoduje jako final step
> Verify that the application performs output encoding and escaping either as a final step before being used by the interpreter for which it is intended or by the interpreter itself.
---
## V1.2 Injection Prevention

:question: 1.2.1 - L1 - Encoding pro output je podle pozadovaneho typu (HTML/XML/...)
> Verify that output encoding for an HTTP response, HTML document, or XML document is relevant for the context required, such as encoding the relevant characters for HTML elements, HTML ?> attributes, HTML comments, CSS, or HTTP header fields, to avoid changing the message or document structure.

:question: 1.2.2 - L1 - Ověřte, zda jsou při dynamickém vytváření URL kódována nedůvěryhodná data podle kontextu
> Verify that when dynamically building URLs, untrusted data is encoded according to its context (e.g., URL encoding or base64url encoding for query or path parameters). Ensure that only safe URL protocols are permitted (e.g., disallow javascript: or data:).

:x: 1.2.3 - L1 - Při dynamickém vytvářeni JavaScriptu se používá kódování výstupu.
> Verify that output encoding or escaping is used when dynamically building JavaScript content (including JSON), to avoid changing the message or document structure (to avoid JavaScript and JSON injection).

:exclamation: - 1.2.4 - L1 - Při dotazech do databáze se používají parametrizované dotazy.
> Verify that data selection or database queries (e.g., SQL, HQL, NoSQL, Cypher) use parameterized queries, ORMs, entity frameworks, or are otherwise protected from SQL Injection and other database injection attacks. This is also relevant when writing stored procedures.

:x:, :question: - Power Tool - 1.2.5 - L1 - Používají se parametrizované OS dotazy nebo kódování výstupu.
> Verify that the application protects against OS command injection and that operating system calls use parameterized OS queries or use contextual command line output encoding.

:x: 1.2.6 - L2 - LDAP injection
> Verify that the application protects against LDAP injection vulnerabilities, or that specific security controls to prevent LDAP injection have been implemented.

:question: 1.2.7 - L2 - XPath injection
>  Verify that the application is protected against XPath injection attacks by using query parameterization or precompiled queries.

:x: 1.2.8 - L2 - LaTeX injection
> Verify that LaTeX processors are configured securely (such as not using the “–shell‑escape”flag) and an allowlist of commands is used to prevent LaTeX injection attacks.

:question: 1.2.9 - L2 - V regulářních výrazech se escapují speciální znaky
> Verify that the application escapes special characters in regular expressions (typically using a backslash) to prevent them from being misinterpreted as metacharacters.

:x: 1.2.10  - L3 - CSV inection
> Verify that the application is protected against CSV and Formula Injection. The application must follow the escaping rules defined in RFC 4180 sections 2.6 and 2.7 when exporting CSV content. Additionally, when exporting to CSV or other spreadsheet formats (such as XLS, XLSX, or ODF), special characters (including ‘=’, ‘+’, ‘‑’, ‘@’, ‘\t’(tab), and ‘\0’(null character)) must be escaped with a single quote if they appear as the first character in a field value.
---
## :x: V1.3 Sanitization - Focuses on cleansing input data by removing or neutralizing malicious characters/content.

---
## :x: V1.4 Memory, String, and Unmanaged Code - Addresses buffer overflows, memory access, and string vulnerabilities in low-level languages.

---  
## V1.5 Safe Deserialization

:exclamation: 1.5.1 - L1 - Analyzátory XML používají restriktivní konfiguraci
> Verify that the application configures XML parsers to use a restrictive configuration and that unsafe features such as resolving external entities are disabled to prevent XML eXternal Entity (XXE) attacks.

:exclamation: 1.5.2 - L2 - Deserializace nedůvěryhodných dat vynucuje bezpečné zpracování vstupů, například použití seznamu povolených typů objektů nebo omezení typů objektů  
> Verify that deserialization of untrusted data enforces safe input handling, such as using an allowlist of object types or restricting client‑defined object types, to prevent deserialization attacks. Deserialization mechanisms that are explicitly defined as insecure must not be used with untrusted input.

:x: 1.5.3  - L3 - Různé analyzátory používané v aplikaci pro stejný datový typ (např. analyzátory JSON, analyzátory XML, analyzátory URL) provádějí analýzu konzistentním způsobem a používají stejný mechanismus kódování znaků
> Verify that different parsers used in the application for the same data type (e.g., JSON parsers, XML parsers, URL parsers), perform parsing in a consistent way and use the same character encoding mechanism to avoid issues such as JSON Interoperability vulnerabilities or different URI or file parsing behavior being exploited in Remote File Inclusion (RFI) or
Server‑side Request Forgery (SSRF) attacks.


---
# V2 - Validation and Business Logic

---

## V2.1 Validation and Business Logic Documentation
Dokumentace popsije validacni pravidla, business logic limity, ... aby bylo jasne, co implementovat.

:question: 2.1.1 - L1 - Dokumentace definuje pravidla overovani datovych typu.
> Verify that the application’s documentation defines input validation rules for how to check the validity of data items against an expected structure. This could be common data formats such as credit card numbers, email addresses, telephone numbers, or it could be an internal data format.

:question: 2.1.2 - L2 - Dokumentace definuje pravidla overovani kontextovych udaju.
> Verify that the application’s documentation defines how to validate the logical and contextual consistency of combined data items, such as checking that suburb and ZIP code match.

:question: 2.1.3 - L2 - Dokumentace obsahuje business logic limity a validaci.
> Verify that expectations for business logic limits and validations are documented, including both per‑user and globally across the application.

---
# V2.2 Input Validation

:exclamation: 2.2.1 - L1 - Validace na zaklade funkcnich ocekavani, napr. seznam pripustnych hodnot, patterny, intervaly
> Verify that input is validated to enforce business or functional expectations for that input. This should either use positive validation against an allow list of values, patterns, and ranges, or be based on comparing the input to an expected structure and logical limits according to predefined rules. For L1, this can focus on input which is used to make specific business or security decisions. For L2 and up, this should apply to all input

:exclamation: 2.2.2 - L1 Validace je v "bezpecne" vrstve, nikoliv pouze na clientske strane
> Verify that the application is designed to enforce input validation at a trusted service layer. While client‑side validation improves usability and should be encouraged, it must not be relied upon as a security control

:exclamation:: 2.2.3 - L2 Funguje validace kombinace zadanych udaju
> Verify that the application ensures that combinations of related data items are reasonable according to the pre‑defined rules.

---
## :x: V2.3 Business Logic Security - Aplikace správně vynucuje procesy obchodní logiky.

---
## :x: V2.4 Anti‑automation - Je vyzadovan zasah lidi a vylouci se nadmernemu mnonzstvi automatickych pozadavku

--- 
# V4 API and Web Service

---
## :x: V4.1 Generic Web Service Security

---
## V4.2 HTTP Message Structure Validation

:exclamation: 4.2.5 - Pouzivaji se mechanismy k zabraneni tomu, aby URIs a hlavicky nebyly prilis dlouhe
> Verify that, if the application (backend or frontend) builds and sends requests, it uses validation, sanitization, or other mechanisms to avoid creating URIs (such as for API calls) or HTTP request header fields (such as Authorization or Cookie), which are too long to be accepted by the receiving component. This could cause a denial of service, such as when sending an
overly long request (e.g., a long cookie header field), which results in the server always responding with an error status.

---
## :x: V4.3 GraphQL

---

## V4.4 WebSocket

:exclamation: 4.4.1 - L1 Pouzivej sifrovane spojeni
> Verify that WebSocket over TLS (WSS) is used for all WebSocket connections. 1

:x: 4.4.2 - L2 Over Origin header pri navazovani spojeni
> Verify that, during the initial HTTP WebSocket handshake, the Origin header field is checked against a list of origins allowed for the application.

:x: 4.4.3 - L2 - Bezpecne overeni spojeni
> Verify that, if the application’s standard session management cannot be used, dedicated tokens are being used for this, which comply with the relevant Session Management security requirements

:x: 4.4.4 - L2 - Tokeny pri prechodu z https na WebSocket jsou overeny pres overene prechozi https spojeni
> Verify that dedicated WebSocket session management tokens are initially obtained or validated through the previously authenticated HTTPS session when transitioning an existing HTTPS session to a WebSocket channel.

---

# V6 Authentication
---
## :x: V6.1 Authentication Documentation

---

## V6.2 Password Security

## 6.2.6 Verify that password input fields use type=password to mask the entry.
Applications may allow the user to temporarily view the entire masked
password, or the last typed character of the password.

---

# V10 OAuth and OIDC
---

## :x: V10.1 Generic OAuth and OIDC Security
---
## V10.2 OAuth Client

:x: 10.2.1 - L2 - Ochrana proti CSRF utokum
> Verify that, if the code flow is used, the OAuth client has protection against browser‑based request forgery attacks, commonly known as cross‑site request forgery (CSRF), which trigger token requests, either by using proof key for code exchange (PKCE) functionality or checking the ‘state’ parameter that was sent in the authorization request.

:x: 10.2.2 - L2 - Pokud OAuth klient podporuje více autorizačních serverů, je třeba bránit tzv. mix-up útokům – tedy situacím, kdy útočník zamění odpovědi mezi servery.
> Verify that, if the OAuth client can interact with more than one authorization server, it has a defense against mix‑up attacks. For example, it could require
that the authorization server return the ‘iss’parameter value and validate it in the authorization response and the token response.

:exclamation: 10.2.3 - L3 - Klient by měl žádat pouze o minimální oprávnění (scopes), která jsou nutná pro jeho funkci.
> Verify that the OAuth client only requests the required scopes (or other authorization parameters) in requests to the authorization server.

---
## :x: V10.x

---

# V11 Cryptography

## :x: V11.1 Cryptographic Inventory and Documentation
Kryptografile musi byt soucast navrhu aplikace, pouzivat primerenou miru sifrovani a mela by probihat evidence a revize všech kryptografických komponent.

## :x: V11.2 Secure Cryptography Implementation
Aplikace musí používat pouze odborně prověřené, standardizované a průběžně spravované kryptografické algoritmy v souladu s aktuálními bezpečnostními standardy a osvědčenými postupy.


## :x: V11.3 Encryption Algorithms

## :x: V11.4 Hashing and Hash‑based Functions
Bezpečnost celého kryptografického systému závisí na bezpečnosti použitých hash funkcí.

## :x: V11.5 Random Values

## :x: V11.6 Public Key Cryptography
Veřejná kryptografie a schválené protokoly pro výměnu klíčů jsou nezbytné pro bezpečnou komunikaci tam, kde není možné sdílet tajné klíče.

## :x: V11.7 In‑Use Data Cryptography
Ochrana dat během jejich zpracování je zásadní. Doporučují se techniky jako plná šifrování paměti, šifrování dat při přenosu a zajištění co nejrychlejšího zašifrování dat po jejich použití.

---

# V12 Secure Communication
Konkretni mechanismy, které by měly být zavedeny pro ochranu dat při přenosu, jak mezi koncovým uživatelem a backendovou službou, tak mezi interními a backendovými službami.

## V12.1 General TLS Security Guidance
Pro bezpečnou TLS komunikaci je klíčové pravidelně kontrolovat konfiguraci, chránit certifikáty a pokud možno používat oddělené certifikáty pro různá provozní prostředí, aby se minimalizovalo riziko kompromitace celé infrastruktury.

:exclamation: 12.1.1 - L1 - Používejte výhradně aktuální a bezpečné verze TLS (1.2 nebo 1.3) 
> Verify that only the latest recommended versions of the TLS protocol are enabled, such as TLS 1.2 and TLS 1.3. The latest version of the TLS protocol must be the preferred option.

:x: 12.1.2 - L2 - Používejte jen schválené a silné šifrovací sady
> Verify that only recommended cipher suites are enabled, with the strongest cipher suites set as preferred. L3 applications must only support cipher suites which provide forward secrecy.

:x: 12.1.3 - L2 - Ověřte, zda jsou mTLS klientské certifikáty důvěryhodné, ještě před tím, než použije identitu z certifikátu,
> Verify that the application validates that mTLS client certificates are trusted before using the certificate identity for authentication or authorization

:x: 12.1.4 - L3 - Zajistěte, aby byl aktivní a správně nastavený mechanismus pro ověřování platnosti certifikátů
Verify that proper certification revocation, such as Online Certificate Status Protocol (OCSP) Stapling, is enabled and configured.

:x: 12.1.5 - L3 - Povolení ECH v TLS chrání citlivé informace před odposlechem během navazování zabezpečeného spojení
> Verify that Encrypted Client Hello (ECH) is enabled in the application’s TLS settings to prevent exposure of sensitive metadata, such as the Server Name Indication (SNI), during TLS handshake processes.

## V12.2 HTTPS Communication with External Facing Services

:exclamation: 12.2.1  - L1 - Všechna připojení k externím HTTP službám musí být chráněna pomocí TLS.
> Verify that TLS is used for all connectivity between a client and external facing, HTTP‑based services, and does not fall back to insecure or unencrypted communications.

:exclamation: 12.2.2 - L1 - veřejně dostupné služby používají veřejně důvěryhodné TLS certifikáty.
> Verify that external facing services use publicly trusted TLS certificates.

## :x: V12.3 General Service to Service Communication Security
Veškerá serverová komunikace — nejen přes HTTP, ale i přes jiné protokoly — by měla být chráněna šifrováním (např. TLS)

Všechna spojení aplikace — interní i externí — musí být šifrována, důvěryhodně ověřována a chráněna proti útokům (např. MITM, replay). Certifikáty musí být validovány a používány správně, přičemž fallback na nezabezpečené protokoly je zakázán.
 
 ---

 # V13 Configuration

## V13.1 Configuration Documentation
Aplikace musí mít zdokumentované způsoby komunikace se službami.

:exclamation: 13.1.1 - L2 - Dokumentujte všechny komunikační potřeby aplikace, včetně externích služeb a případů, kdy uživatel může zadat externí adresu, ke které se aplikace připojuje
> Verify that all communication needs for the application are documented. This must include external services which the application relies upon and cases where an end user might be able to provide an external location to which the application will then connect.

:question: 13.1.2 - L3  Pro každou službu definujte maximální počet souběžných připojení 
> Verify that for each service the application uses, the documentation defines the maximum number of concurrent connections (e.g., connection pool limits) and how the application behaves when that limit is reached, including any fallback or recovery mechanisms, to prevent denial of service conditions.

:question: 13.1.3 - L3 Dokumentujte strategie správy zdrojů pro všechny externí systémy/služby
> Verify that the application documentation defines resource‑management strategies for every external system or service it uses (e.g., databases, file handles, threads, HTTP connections). This should include resource‑release procedures, timeout settings, failure handling, and where retry logic is implemented, specifying retry limits, delays, and back‑off algorithms. For synchronous HTTP request–response operations it should mandate short timeouts and either disable retries or strictly limit retries to prevent cascading delays and resource exhaustion.

:x: 13.1.4 - L3 Definujte v dokumentaci kritická tajemství (secrets) pro bezpečnost aplikace a plán jejich rotace
> Verify that the application’s documentation defines the secrets that are critical for the security of the application and a schedule for rotating them, based on the organization’s threat model and business requirements


## V13.2 Backend Communication Configuration
Aplikace musí být bezpečně nakonfigurována pro komunikaci se všemi interními i externími službami, přičemž konfigurace musí být chráněna před zneužitím.

:question: 13.2.1 - L2 Komunikace mezi backend komponentami, které nepodporují standardní uživatelský session mechanismus (API, middleware, datové vrstvy), musí být ověřena autentizací pomocí individuálních servisních účtů, krátkodobých tokenů nebo certifikátů. Nesmí se používat neměnné přihlašovací údaje jako hesla, API klíče nebo sdílené privilegované účty.
> Verify that communications between backend application components that don’t support the application’s standard user session mechanism, including APIs, middleware, and data layers, are authenticated. Authentication must use individual service accounts, short‑term tokens, or certificate‑based authentication and not unchanging credentials such as passwords, API keys, or shared accounts with privileged access.

:question: 13.2.2 - L2 Všechny účty používané pro komunikaci mezi backend komponentami musí mít minimální nezbytná oprávnění
> Verify that communications between backend application components, including local or operating system services, APIs, middleware, and data layers, are performed with accounts assigned the least necessary privileges.

:question: 13.2.3 - L2  Použité přihlašovací údaje pro autentizaci služeb nesmí být výchozí (defaultní), například root/root nebo admin/admin.
> Verify that if a credential has to be used for service authentication, the credential being used by the consumer is not a default credential (e.g., root/root or admin/admin).

:x: 13.2.4 - L2 Musí být používán allowlist definující externí zdroje a systémy, se kterými je aplikace oprávněna komunikovat
> Verify that an allowlist is used to define the external resources or systems with which the application is permitted to communicate (e.g., for outbound requests, data loads, or file access). This allowlist can be implemented at the application layer, web server, firewall, or a combination of different layers.

:x: 13.2.5 - L2 Webový nebo aplikační server musí být nakonfigurován s allowlistem
> Verify that the web or application server is configured with an allowlist of resources or systems to which the server can send requests or load data or files from.

:exclamation: 13.2.6 - L3 - Při připojování k jednotlivým službám musí aplikace dodržovat zdokumentovanou konfiguraci
> Verify that where the application connects to separate services, it follows the documented configuration for each connection, such as maximum parallel connections, behavior when maximum allowed connections is reached, connection timeouts, and retry strategies.

## :x: V13.3 Secret Management
Správa a bezpečná manipulace s tajnými údaji je nezbytná pro ochranu dat v aplikaci, přičemž kryptografické požadavky jsou řešeny v samostatné kapitole.

## V13.4 Unintended Information Leakage
Produkční konfigurace by měly být zabezpečeny proti zveřejňování nepotřebných informací

:exclamation: 13.4.1 - L1 - Ověřte, že aplikace je nasazena bez zdrojových kontrolních metadat (např. složky .git nebo .svn),
> Verify that the application is deployed either without any source control metadata, including the .git or .svn folders, or in a way that these folders are inaccessible both externally and to the application itself.

:exclamation: 13.4.2 - L2 - Debug režimy musí být ve všech produkčních komponentech vypnuty
> Verify that debug modes are disabled for all components in production environments to prevent exposure of debugging features and information leakage.

:x: 13.4.3 - L2 - Webové servery nesmí zobrazovat výpisy adresářů, pokud to není výslovně zamýšleno.
> Verify that web servers do not expose directory listings to clients unless explicitly intended.

:x: 13.4.4 - L2 - HTTP metoda TRACE nesmí být v produkci podporována
> Verify that using the HTTP TRACE method is not supported in production environments, to avoid potential information leakage.

:x: 13.4.5 - L2 - Dokumentace (např. interní API) a monitorovací endpointy nesmí být dostupné veřejně, pokud to není záměr.
> Verify that documentation (such as for internal APIs) and monitoring endpoints are not exposed unless explicitly intended.

:question: 13.4.6 - L3 - Aplikace nesmí zveřejňovat podrobné informace o verzích backendových komponent.
> Verify that the application does not expose detailed version information of backend components.

:x: 13.4.7 - L3 - Webová vrstva musí být nakonfigurována tak, aby sloužila pouze soubory s konkrétními příponami
> Verify that the web tier is configured to only serve files with specific file extensions to prevent unintentional information, configuration, and source code leakage.

---

# V14 Data Protection

## :x: V14.1 Data Protection Documentation
Je nutné systematicky identifikovat a klasifikovat citlivá data a mít jasně definované a dokumentované požadavky, jak tato data bezpečně chránit a spravovat.

## V14.2 General Data Protection

:question: 14.2.1 - L1 - Citlivá data by se měla posílat jen v těle nebo hlavičce HTTP zprávy, ne v URL, aby se ochránila před nechtěným zveřejněním.
> Verify that sensitive data is only sent to the server in the HTTP message body or header fields, and that the URL and query string do not contain sensitive information, such as an API key or session token.

:x: 14.2.x

## :x: V14.3 Client‑side Data Protection

--- 
# V15 Secure Coding and Architecture

## V15.1 Secure Coding and Architecture Documentation

:question: 15.1.1 - L1 - dokumentace určuje, jak rychle podle závažnosti se řeši zranitelnost a aktualizace knihoven třetích stran
> Verify that application documentation defines risk based remediation time frames for 3rd party component versions with vulnerabilities and for updating libraries in general, to minimize the risk from these components.

:question: 15.1.2 - L2 - Je nutné mít aktuální seznam všech knihoven třetích stran a zajistit, že pocházejí z ověřených a spolehlivých zdrojů.
> Verify that an inventory catalog, such as software bill of materials (SBOM), is maintained of all third‑party libraries in use, including verifying that components come from pre‑defined, trusted, and continually maintained repositories.

:question: 15.1.3 - L2 - Dokumentace má jasně uvádět, které funkce jsou náročné na čas nebo zdroje, a popisovat opatření (např. fronty, asynchronní zpracování, omezení paralelismu), aby nedošlo k výpadkům nebo překročení časových limitů.
> Verify that the application documentation identifies functionality which is time‑consuming or resource‑demanding. This must include how to prevent a loss of availability due to overusing this functionality and how to avoid a situation where building a response takes longer than the consumer’s timeout. Potential defenses may include asynchronous processing, using queues, and limiting parallel processes per user and per application.

:question: 15.1.4 - L3 - Dokumentace má jasně označovat knihovny třetích stran s vyšším bezpečnostním rizikem.
> Verify that application documentation highlights third‑party libraries which are considered to be “risky components”

:question: 15.1.5 - L3 - Dokumentace má jasně uvádět, ve kterých částech aplikace se používají funkce s vysokým bezpečnostním rizikem.
> Verify that application documentation highlights parts of the application where “dangerous functionality”is being used.

## V15.2 Security Architecture and Dependencies

:exclamation: 15.2.1 - L1 - Používat jen komponenty v souladu s lhůtami pro aktualizace.
> Verify that the application only contains components which have not breached the documented update and remediation time frames.

:exclamation: 15.2.2 - L2 - Zajistit ochranu proti výpadkům kvůli náročným funkcím.
> Verify that the application has implemented defenses against loss of availability due to functionality which is time‑consuming or resource‑demanding, based on the documented security decisions and strategies for this.

:exclamation: 15.2.3 - L2 - V produkci nesmí být nadbytečný ani testovací kód.
> Verify that the production environment only includes functionality that is required for the application to function, and does not expose extraneous functionality such as test code, sample snippets, and development functionality.

:exclamation: 15.2.4  - L3 - Komponenty a závislosti musí pocházet z důvěryhodných repozitářů, aby nehrozil dependency confusion.
> Verify that third‑party components and all of their transitive dependencies are included from the expected repository, whether internally owned or an external source, and that there is no risk of a dependency confusion attack. 

:question: 15.2.5 - L3 - Rizikové části aplikace musí mít extra ochrany (sandboxing, izolace apod.).
> Verify that the application implements additional protections around parts of the application which are documented as containing “dangerous functionality”or using third‑party libraries considered to be “risky components”. This could include techniques such as sandboxing, encapsulation, containerization or network level isolation to delay and deter
attackers who compromise one part of an application from pivoting elsewhere in the application.


## V15.3 Defensive Coding
> This section covers vulnerability types, including type juggling, prototype pollution, and others,
which result from using insecure coding patterns in a particular language.

:x: 15.3.1 - L1 - Vrátit jen potřebná pole, ne celý objekt.
> Verify that the application only returns the required subset of fields from a data object. For example, it should not return an entire data object, as some individual fields should not be accessible to users.

:x: :question:  15.3.2 - L2 - Backend nesmí slepě následovat přesměrování.
> Verify that where the application backend makes calls to external URLs, it is configured to not follow redirects unless it is intended functionality.

:x: 15.3.3 - L2 Omezit povolená pole → ochrana proti mass assignment.
> Verify that the application has countermeasures to protect against mass assignment attacks by limiting allowed fields per controller and action, e.g., it is not possible to insert or update a field value when it was not intended to be part of that action.

:x: 15.3.4 - L2 - Správně přenášet původní IP pro logy a bezpečnostní kontroly.
> Verify that all proxying and middleware components transfer the user’s original IP address correctly using trusted data fields that cannot be manipulated by the end user, and the application and web server use this correct value for logging and security decisions such as rate limiting, taking into account that even the original IP address may not be reliable due to dynamic IPs, VPNs, or corporate firewalls.

:question: 15.3.5 - L2 - Zajistit správné datové typy a přísné porovnávání.
> Verify that the application explicitly ensures that variables are of the correct type and performs strict equality and comparator operations. This is to avoid type juggling or type confusion vulnerabilities caused by the application code making an assumption about a variable type.

:x: 15.3.6 - L2 - V JavaScriptu chránit proti prototype pollution (Set/Map místo objektů).
> Verify that JavaScript code is written in a way that prevents prototype pollution, for example, by using Set() or Map() instead of object literals. 

:x: 15.3.7 - L2 - Mít obranu proti HTTP parameter pollution.
> Verify that the application has defenses against HTTP parameter pollution attacks, particularly if the application framework makes no distinction about the source of request parameters (query string, body parameters, cookies, or header fields).

## V15.4 Safe Concurrency
Sekce se zaměřuje na rizika spojená s paralelním zpracováním (race conditions, TOCTOU, deadlocky atd.) a popisuje strategie, jak je minimalizovat.

:exclamation: 15.4.1 - L3 - Sdílené objekty musí být chráněny pomocí thread-safe struktur a synchronizace.
> Verify that shared objects in multi‑threaded code (such as caches, files, or in‑memory objects accessed by multiple threads) are accessed safely by using thread‑safe types and synchronization mechanisms like locks or semaphores to avoid race conditions and data corruption.

:exclamation: 15.4.2 - L3 - Kontroly a následné akce musí být prováděny atomicky 
> Verify that checks on a resource’s state, such as its existence or permissions, and the actions that depend on them are performed as a single atomic operation to prevent time‑of‑check to time‑of‑use (TOCTOU) race conditions. For example, checking if a file exists before opening it, or verifying a user’s access before granting it.

:exclamation: 15.4.3 - L3 - Zámky používat konzistentně a řídit je v rámci správy zdroje → prevence deadlocků/livelocků.
> Verify that locks are used consistently to avoid threads getting stuck, whether by waiting on each other or retrying endlessly, and that locking logic stays within the code responsible for managing the resource to ensure locks cannot be inadvertently or maliciously modified by external classes or code.

:x: :question: 15.4.4 - L3 - Zajistit férové přidělování zdrojů (thread pools, spravedlivé plánování) → prevence starvation.
> Verify that resource allocation policies prevent thread starvation by ensuring fair access to resources, such as by leveraging thread pools, allowing lower‑priority threads to proceed within a reasonable timeframe.

--- 
# V16 Security Logging and Error Handling
:exclamation: Logs should not include sensitive personal data unless legally required, and any logged data must be
protected as a high‑value asset.

## :x: V16.1 Security Logging Documentation
## :x: V16.2 General Logging
## :x: V16.3 Security Event
## V16.4 Log Protection

:x: :question: 16.4.1 - L2 - Ověřte, že všechny logovací komponenty správně kódují data, aby se zabránilo log injection.
> Verify that all logging components appropriately encode data to prevent log injection

:x: :question: 16.4.2 - L2 - Ověřte, že logy jsou chráněny před neoprávněným přístupem a nemohou být upravovány.
> Verify that logs are protected from unauthorized access and cannot be modified.

:x: :question: 16.4.3 - L2 - Ověřte, že logy jsou bezpečně přenášeny do logicky odděleného systému pro analýzu, detekci, alerting a eskalaci. Cílem je zajistit, aby v případě kompromitace aplikace nebyly ohroženy i logy.
> Verify that logs are securely transmitted to a logically separate system for analysis, detection, alerting, and escalation. The aim is to ensure that if the application is breached, the logs are not compromised.

## V16.5 Error Handling
Tato část definuje požadavky k zajištění toho, aby aplikace selhávaly bezpečně a bez odhalování citlivých interních detailů.

:question: 16.5.1 - L2 - Ověřte, že při neočekávané nebo bezpečnostně citlivé chybě je uživateli vrácena obecná zpráva, která nezpřístupní interní data systému, jako jsou stack traces, dotazy, tajné klíče či tokeny.
> Verify that a generic message is returned to the consumer when an unexpected or security‑sensitive error occurs, ensuring no exposure of sensitive internal system data such as stack traces, queries, secret keys, and tokens.

:question: 16.5.2 - L2 - Ověřte, že aplikace pokračuje v bezpečném provozu i při selhání přístupu k externím zdrojům, například použitím vzorů jako circuit breakers nebo graceful degradation. 
> Verify that the application continues to operate securely when external resource access fails, for example, by using patterns such as circuit breakers or graceful degradation.

:question: 16.5.3 - L2 - Ověřte, že aplikace selhává bezpečně a kontrolovaně, včetně situací, kdy nastane výjimka, a tím brání fail-open stavům (např. zpracování transakce navzdory chybám při validační logice).
> Verify that the application fails gracefully and securely, including when an exception occurs, preventing fail‑open conditions such as processing a transaction despite errors resulting from validation logic.

:question: 16.5.4 - L3 - Ověřte, že je definován „last resort“ error handler, který zachytí všechny neošetřené výjimky. To zajistí jednak zaznamenání detailů chyb do logů, jednak ochrání před tím, aby chyba shodila celý aplikační proces a způsobila nedostupnost služby.
> Verify that a “last resort”error handler is defined which will catch all unhandled exceptions. This is both to avoid losing error details that must go to log files and to ensure that an error does not take down the entire application process, leading to a loss of availability

---



