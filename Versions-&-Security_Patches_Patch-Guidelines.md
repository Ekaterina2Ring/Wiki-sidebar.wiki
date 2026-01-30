Guidelines pro vytvareni patchu.

- Patch by mel byt hotfix specifickeho problemu, za ucelem opravit problem u zakaznika, pokud nemuze upgradovat nebo neni mozne pockat na vydani nove verze.
- Patch by mel byt ZIP obsahujici:
  - READ_ME
    Textovy soubor **v anglictine** obsahujici nasledujici:
    - Popis, co patch opravuje
    - Pro jakou verzi produktu je patch urceny
    - Step-by-step guide, jak patch aplikovat
  - Patch
    Soubory potrebne k aplikaci patche (nejlepe ve slozce Patch)
- Jmeno patche by melo byt kratke a vystizne (jaky problem resi) se suffixem `_Patch`
- Patch by mel byt nahran k RC verzi, pro kterou je urceny (`\\sba2rfs01\Distributions_ReleaseCandidates\Hot fixes`)
  - Idealne by bylo dobre ho nahrat i do `\\odin\ISO\Patches`, aby byl dostupny, pokud bude `sba2rfs01` z nejakeho duvodu nedostupne
- Patch by mel mit zaznam na [wiki strance](./Patches), aby sel jednoduse dohledat
  - Pridat datum, kdy byl vydat, aby se vedelo co je nejnovejsi patch
- Dat vedet Release Managerovi (Monice), ze se nahral patch k RC verzi