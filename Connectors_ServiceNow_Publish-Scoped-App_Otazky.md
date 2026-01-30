
Zde jsou moznosti jak lze sharovat aplikaci, predpokkladam, ze chceme `Publish to the ServiceNow Store` -> aspon za me to dava smysl. 
[[/.attachments/image-43748d3f-fa00-420d-b70e-8038f22b4abb.png|image.png]]
Zdroj: [Application Sharing](https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/applications/concept/c_SharingApplications.html)

**Otazka**: Mame aplikaci publishovat do ServiceNow storu?

---

Cely postup jak publishnout applikaci jsem prosel a vypada to jednoduse.

[[/.attachments/image-cc3c3654-2077-4171-88fb-39a0c452dd41.png|image.png]]
Zdroj: [Publish an application to the ServiceNow Store](https://www.servicenow.com/docs/bundle/yokohama-application-development/page/build/applications/task/t_PublishAppsToTheServiceNowStore.html)

**Otazka**: Jak probiha certifikace? Mame applikaci publishnout a pote probehne certifikace? nebo jak jim mame aplikaci predat?

---


Tady je postup, jak zakaznik aplikaci nainstaluje.
Zdroj: [Install a ServiceNow Store application](https://www.servicenow.com/docs/bundle/washingtondc-application-development/page/build/applications/task/t_InstallApplications.html)

**Otazka:** Bude po publisnuti nase aplikace verejne dostupna v ServiceNow Storu? nebo jak se k ni zakaznik dostane?

---

**Otazky:**
Po publishnuti aplikace, prepokladam u nas zustane kopiie aplikace proti ktere, muzeme dal vyvijet a upravovat dle libosti bez toho aniz bychom ovlivnovali produkci?

Az se rozhodeneme pro update, staci pouze zvednout verze a znovu udelat publish kolecko? nebo jak probihaji updates?

Kdyz udelame update, bude muset znovu probehnout certifikace a schvaleni od ServiceNow? Jak dlouho to vetsinou trva?

Kdyz vydame novou verzi, dostanou zakaznici nejake oznameni? Aplikace dostane nejaky flag?

Co se stane se starou verzi aplikace? Muze se stat, ze nekteri zakaznici budou pouzivat starsi verzi a nekteri uz novou

Cross scope priviledges -> prava applikace se nyni v developerskem modu vytvari automaticky, pri zavolani endpointu se automaticky pridaji i potrebna prava, bude to takhle fungovat i po vydani aplikace nebo musime vsechny prava pridat pred vydanim?