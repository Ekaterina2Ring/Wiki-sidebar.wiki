# CUIC Stock Reports Stored Procedures

Tento postup se muze hodit pri vytvareni konektorovych kalkulaci zalozenych na CUIC Stock Reportech.

## CUIC Report
V CUIC Reportu si muzete zobrazit jmeno SP:  
[[/.attachments/image-f6c09725-5903-4db5-afbb-8afd4cd405cb.png|image.png]]  
[[/.attachments/image-3dfbf70c-01bd-466f-8e02-1f272d7f62b7.png|image.png]]

## Pripojeni na Uccx
Na pripojeni potrebujete Databazovy nastroj, ktery podporuje Informix - napriklad, DBeaver (stazeni na https://dbeaver.io/download/).

Po instalaci (muze se nechat v instalatoru vse na default hodnotach), si musite pridat pripojeni - v nem vyberte Informix (nejspis bude pod "Other":  
[[/.attachments/image-af5332a3-6e27-407f-8946-f83f4ed3201d.png|image.png]]  
Detaily pro pripojeni jsou stejne jako s ODBC DSN zaznamem, pouzivanym na Uccx konektoru:  
[[/.attachments/image-2c776f4f-e0dc-4e13-9e1f-aab220b8f9ec.png|image.png]]  
Musi se nastavit Host, Port, Server, Database/Schema, Username, Password; zbytek se muze nechat v defaultu.

Nasledne provedte test a dostanete prompt na stazeni komponentu:  
[[/.attachments/image-d46f3bcb-1b8e-4a27-a6b8-24f9f4e4b4b1.png|image.png]]  
To potvrdte a znovu zkuste test:  
[[/.attachments/image-62007341-bece-42e0-8829-9e1ec66beeb3.png|image.png]]  

Ted uz se konecne muzete proklikat na procedury na Uccx:  
[[/.attachments/image-ac5bdcd8-bdde-42b2-ba68-3c678d5f6666.png|image.png]]  
Procedur je tam hromada, takze pak muzete pouzit vyhledavani podle jmena ziskaneho z CUIC reportu:  
Jakmile vyberete tu SP co chcete, prekliknutim na zalozku Source (defaultne to jde na Procedure Parameters) si uz konecne zobrazite primo tu SP:  
[[/.attachments/image-99b3ee63-a427-490b-afd4-af2ea5e2fe6a.png|image.png]]  