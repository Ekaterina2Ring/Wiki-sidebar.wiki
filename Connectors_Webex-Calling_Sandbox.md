## **Sandbox:**
Tady se dá requestnout [sandbox](https://developer.webex.com/calling/docs/developer-sandbox-guide)  
Pošlou e-mail s informacemi, jak se přihlásit do Webex Control Hubu.  

---

## **Tvorba uživatelů:**
Je potřeba přidat dva uživatele.  
Nejsou potřeba další e-maily, je však nutné dodržet doménu – vše chodí na e-mail, pod kterým byl sandbox requestnutý.  
[[/.attachments/image-2560bcf8-2670-47d6-bb98-3a091c7d0057.png|image.png]]

Uživatelům je potřeba přidělit **Webex Calling licenci** a **extension**.  
[[/.attachments/image-2adf8023-162a-4724-8356-439137bd0177.png|image.png]]

---

## **PSTN:**
Location -> Calling tab -> PSTN connection  
[[/.attachments/image-13b0ef55-3980-49b3-a8d9-06fc264a83ef.png|image.png]]  
Jako providera jsem vybral Webex Contact Center PSTN Plan.

---

## **Přidání čísla:**
Calling -> Numbers Tab -> Add  
[[/.attachments/image-13c36090-8366-40e5-af27-7ddfdfb76e71.png|image.png]]  
Číslo je z wiki: [American phone numbers](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/88/Home-Page)

[[/.attachments/image-58ffe927-da1e-42ab-84ff-b382c2b6ecf9.png|image.png]]

---

## **Přidání queue:**
Calling -> Features Tab -> Call Queue -> Add new  
[[/.attachments/image-9cad7f5b-bfd2-495a-8e71-a1439f2cdf46.png|image.png]]

Zbytek vyplnit podle uvážení.  
Nezapomenout do fronty přidat vytvořené uživatele.  
[[/.attachments/image-9248eaf9-80ec-4026-9a3f-d9dd2ee48946.png|image.png]]

---

## **Přidání čísla pro Location:**
Location -> Calling tab -> Main number  
[[/.attachments/image-524ee5bd-7047-4365-9736-e55e74c4d117.png|image.png]]

---

## **Volání mezi uživateli:**
Přihlásit se oběma uživateli do Webex aplikace (ne na webu, ale do desktopové aplikace – na webu chybí dial pad).  
Otevřít dial pad a vytočit číslo fronty – mělo by to zvonit druhému uživateli.

Přihlášený uživatel: Available, Queue1
[[/.attachments/image-7dd47db3-6ff3-47fd-89ec-2829bdc6bb8a.png|image.png]]

---

## **Real-Time statistiky:**
Pod záložkou Analytics je možné přidat nový dashboard a do něj vložit real-time statistiky. Webex k tomu využívá své interní API.  
[[/.attachments/image-1e01a97f-37b7-4b92-bd81-6681922af0ff.png|image.png]]

---

## **Bearer Token:**
Zde je možné získat Bearer token: [Webex devoloper](https://developer.webex.com/)  
[[/.attachments/image-b7adc0af-cece-4706-bf70-7fbbe6f579d2.png|image.png]]

