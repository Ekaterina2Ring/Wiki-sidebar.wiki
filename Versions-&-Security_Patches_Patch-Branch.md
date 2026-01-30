Pokud vytvarime Patch, tak je potreba:
- Vytvorit `_patches` branch (pokud jiz neexistuje) vychazeji z RC branche connectoru, pro ktery se patch dela
- Vytvorit si branch vychazejici z patches branche, ktera bude linknuta v tasku pro pripravu patche
- Implementovat potrebne zmeny
- Udelat PR do patches branche
- Udelat patch, see [Patch Guidelines](./Patches-Patch-Guidelines)

Example:
Chci udelat patch pro Uccx v9.1.2 a patches branch neexistuje.

1. Vytvorim si patches branch
<img width="486" height="353" alt="image" src="https://github.com/user-attachments/assets/f0956246-9995-4b31-8f0f-c08074347066" />
<br/>

2. Vytvorim si branch pro task
<img width="488" height="431" alt="image" src="https://github.com/user-attachments/assets/f331a025-c347-4b2e-aa38-cea9eb902c04" />
<br/>

3. Reimplementuju potrebne zmeny
<img width="555" height="683" alt="image" src="https://github.com/user-attachments/assets/57ac6988-b45a-4830-974d-eab7b104bd35" />
<br/>

4. Udelam PR
<img width="1017" height="830" alt="image" src="https://github.com/user-attachments/assets/e7bbafe5-1e39-4f82-88f5-4bc393221caf" />
<br/>

5. Pustim `createInstallationPackage` build a vytvorim Patch