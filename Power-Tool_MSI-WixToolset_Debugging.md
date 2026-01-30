# Installer
Debugovani installeru je pouze mozne pomoci logu, ktere se daji ziskat, kdyz se MSI pusti nasledujicim commandem:

```
msiexec /i MyApplication.msi /l*v MyLogFile.txt
```

More info: https://wixtoolset.org/docs/v3/howtos/general/get_a_log/

# Custom Actions
Debugovani custom actions je 'jedonudussi', protoze lze pouzit Just-In-Time Debugger. Pravdepodobne lze attachnout debugger k installatoru nez se custom action pusti a dat si breakpoint v CA projectu, ale nejjednodussi je pridat nasledujici statement na zacatek CA, zbuildit a pustit installer.

```
Debugger.Launch();
```

Toto automaticky pusti Just-In-Time Debugger a pauzne code execution.