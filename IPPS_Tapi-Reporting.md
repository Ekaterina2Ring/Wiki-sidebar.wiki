# Tapi-Reporting

## Navigation
- [Different-server-than-DW](./Tapi-Reporting/Different-server-than-DW)

---

# Testovaci scenare 
nastaveno, testovano 16.1.2023, nastavoval Marek
linky:
- 294 (Dita Jabber - notebook)
- 185 (Lab 5 CIPS - Dita virtual)
- 91 (Fyzicky telefon)
- 100 (HT / Pilot)
- 555 (Park number)
- 991 (PickUp number)

## Simple Call
Step 1: 294 -> 185 (answer)

## Redirect
Step 1: 294 -> 185 (answer) 
Step 2: 185 redirect to 91 

## HT Call
Step 1: 294 -> 100
Step 2: answer in 185

## Conference
Step 1: 294 -> 91
Step 2: create conference on 294 (with 185)

## Pick Up
Step 1: 91 -> 294 (not answer)
Step 2: wait 5s for notification on 185
Step 3: 185 - Pick Up -> Answer

## Park
Step 1: 294 -> 185 (answer)
Step 2: 185 -> Park
Step 3: 91 -> 555 
 


