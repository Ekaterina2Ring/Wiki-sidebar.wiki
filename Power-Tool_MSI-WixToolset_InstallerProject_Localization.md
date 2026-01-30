Pokud chceme mit lokalizovane stringy, tak je potreba vytvorit localization file (.wxl), ktery vypada nasledovne:

```xml
<WixLocalization xmlns="http://wixtoolset.org/schemas/v4/wxl" Culture="en-US">
    <String Id="DowngradeError" Value="A newer version of !(wix.ApplicationFullName) is already installed." />
</WixLocalization>
```

Key points:
- `WixLocalization` musi byt root tag
  - `Culture` attribute specifikuje pro jaky environment culture se nasledujici preklady pouziji
- `String` definuje string variable
  - `Id` attribute je jmeno string variable
  - `Value` attribute je hodnota string variable

Pouziva se pak nasledovne, kde `!()` rika, ze se jedna o variable, `loc` rika, ze se jedna o localization variable a `DowngradeError` je String Id

```xml
<MajorUpgrade DowngradeErrorMessage="!(loc.DowngradeError)" />
```