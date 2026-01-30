# Database Settings
Testovaci databaze jsou na serveru `magni.2Ring.cz`, instance `SQLSERVER2016`  

Prihlasovaci udaje:
- DWApplication / TwoRing123-
- DWXApplication / TwoRing123-

Testovaci databaze:  
- `Uptake` pro UpstreamWorks connector
- `UWF_IRDB` pro UpstreamWorks connector 
- `DW_AvayaConnector_Tests_wbcms` pro Avaya connector
- `DW_UcceConnector_Tests_dCloud_awdb` pro Ucce connector
- `DW_UccxConnector_Tests_db_cra` pro Uccx connector
- `test_sideA` pro Ucce connector (pouze pro testy)
- `test_sideB` pro Ucce connector (pouze pro testy)

U testovacich databazi jsou naplanovany joby, ktere kazde rano (ve 3) aktualizuji datumy v tabulkach (spousteji SP dbo.UpdateDates)  
Databaze jsou zazalohovany v adresari `C:/DWConnectors_Backup_Test`, zalohy jsou i na odinovi (`\\odin\ISO\share\DW\Zaloha Magni\`)  

# Nastaveni ODBC 
## Uccx
<img width="594" height="421" alt="image" src="https://github.com/user-attachments/assets/b682fc0b-7558-40ae-befd-78d5b1bd48a3" />
<br />
<img width="506" height="362" alt="image" src="https://github.com/user-attachments/assets/d6b3b6bf-3087-4277-b898-756188b30802" />
<br />
<img width="506" height="362" alt="image" src="https://github.com/user-attachments/assets/174c9e91-d7a5-4a6b-a20c-347512e3a290" />
<br />
<img width="506" height="362" alt="image" src="https://github.com/user-attachments/assets/de78fe70-3b3a-4a86-9a2c-8d16792d7b22" />  

## Avaya
analogicky k Uccx  
- jmeno `magni.2Ring.cz_Avaya`
- defaultni databaze `DW_AvayaConnector_Tests_wbcms`

## Uccx Informix    
testovano s driverem `clientsdk.4.10.FC5DE.WIN` (`\\odin\ISO\software\Cisco\UCCX\clientsdk.4.10.FC5DE.WIN.zip`)  
bylo by vhodne otestovat novejsi - zdroj https://www.ciscounitytools.com/Applications/CxN/InformixODBC/InformixODBC.html (zkopirovan na odina)  

DataSource/ServerName: `uccx125su1.2ring.cz`

<img width="594" height="421" alt="image" src="https://github.com/user-attachments/assets/1b4c1bb6-27bd-48cb-ba4d-aaff923c97e2" />
<br />
<img width="439" height="382" alt="image" src="https://github.com/user-attachments/assets/9db6be50-802d-4e2f-ab37-ba212cdf47d6" />
<br />
<img width="439" height="382" alt="image" src="https://github.com/user-attachments/assets/b8bcbc00-55e3-4264-87a2-7dfd8b9e6105" />




