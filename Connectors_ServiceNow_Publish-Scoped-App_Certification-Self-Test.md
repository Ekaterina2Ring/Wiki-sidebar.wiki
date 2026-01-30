Provest Self-Test podle Service Now dokumentace a projit pripadne errory
Documentation: [Certification Self-Test Tool](https://www.servicenow.com/community/app-publisher-blog/using-the-certification-self-test-tool/ba-p/2477355)

Validation Output:

---
- Note: V tuto chvili jediny error, pouzivame GlideRecord misto GlideRecordSecure, na zaklade doporuceni od Service Now. Je to takto abbychom nemuseli vytvaret ACL na tabulky a fieldy v Service Now pres globalni script, misto toho byla pridana do scoped aplikace nova property Whitelisted tables, ktera se pouziva v ParameterValidator.js, proti tomuto seznamu se prozene kazdy API call a overi se ze tabulka, kteoru chceme je na seznamu.

[[/.attachments/image-eed72558-1704-476c-acb7-8247ac27801a.png|image.png]]

- Problem: `GlideRecord for table operations`
- Frequency: `1`
- https://tpp.servicenow.com/sn_appstore_store.do#!/tpp/help?article=KB0030111
- Review Notes:
`The application utilizes **GlideRecord** instead of **GlideRecordSecure**, in accordance with ServiceNow’s recommendations.  
This design choice eliminates the need to create ACLs for tables and fields through a global script.  
To ensure security and controlled access, a new property named **“Whitelisted tables”** has been introduced within the scoped application.  
This property is referenced in **ParameterValidator.js**, where each API call is validated against the whitelist to confirm that the requested table is authorized.`

---


***Click [here](https://tpp.servicenow.com/sn_appstore_store.do#!/tpp/help?article=KB0030344 "https://tpp.servicenow.com/sn_appstore_store.do#!/tpp/help?article=KB0030344") to know on how to How to submit a new version of an application on the Store Publisher Portal when it is in “Update Required” status.**
