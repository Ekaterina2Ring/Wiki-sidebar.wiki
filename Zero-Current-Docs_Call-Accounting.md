# Development
1. Stahnout projekt z TFS - https://devops.2ring.com/2Ring/CA/_versionControl
2. Pripojit disk W s knihovnami, pro vyvoj zkopirovat z odina, pro distribuci slouzi primo odin
[[/.attachments/obrazek-a140f3f2-bfc4-4549-869e-fdf172386bea.png|obrazek.png]]
3. Zbuildit CA projekt
4. Zbuildit Scheduler projekt (muzi bezet, aby byl pristup do menu Scheduler)
5. Nainstalovat si databazi (nebo importnout uz nejakou funkcni, zkonfigurovanou)
6. Nastavit si v environment variables connection string na databazi
[[/.attachments/obrazek-bca26f59-125d-4aca-bfd9-e7e0038ef619.png|obrazek.png]]  
name: `CA_DBConnectionString`
value: `Data Source=localhost\sqlexpress;Initial Catalog=CA_Vyvoj;User ID=CAApplication;Password=CAApplication;Integrated Security=false;MultipleActiveResultSets=true;Application Name=2Ring CallAccounting;Timeout=1200;`
6. Nastavit v registrech adresu na WCF sluzbu pro vysteni parametru
[[/.attachments/obrazek-a3c9514a-4554-4068-946a-062cec4da843.png|obrazek.png]]
