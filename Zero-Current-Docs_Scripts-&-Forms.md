# Scripts & Forms

## Navigation
- [Client Flow](./Scripts-&-Forms/Client-Flow)
- [S&F Builds](./Scripts-&-Forms/S&F-Builds)

---

[Builds](/Zero-Current-Docs/Scripts-&-Forms/S&F-Builds)

Testovaci gadgety - https://magni.2ring.cz/support/ga_5_3_2/ConfigurationPage/#browser

# Client Flow
Shell.ts

[[/.attachments/shell_ts-15b0a73a-3b86-490d-95da-46ae0497e06e.jpg|shell_ts.jpg]]

# Security Issue
Durandal ma v zavislostech jQuery, a lze updatovat maximalne na verzi 4.5.1, ktera ma security problemy
-> prejit na VueJs

# Udelat

## Web-API
prepsat
- .NET Core 6
- odstranit standalone mode, autorizaze pouze JWT tokenem
- kryptovat connection string do databaze
- zdokumentovat API

## Client
prepsat do Vue
- pripravit projekt s Vue (Routing, State Management, Typescript)
- pripravit buildy
- prepsat shell.ts
- pripravit "store" pro data (configuration file, wizard/hierarchy form, user configuration, ...)
- implementovat Wizard page
  - Current Form
    - form
    - conclusions
    - timeline
    - end form
  - Incomplete Forms
  - Completed Forms
  - Configuration
  - Transfer - prozkoumat + zdokumentaovat
- implementovat Hierarchy page
- implementovat jednotlive komponenty
  - answerType - date, float, number, radio, text, texareaa
  - cardType - dropdownlist, form, multichoice, singlechoice
  - datetime picker
- implementovat komunikaci
  - spojeni s Gadgety (IDENTITY_TOKEN)
  - vytazeni configuration file (json) ze serveru
  - komunikace s WebAPI
- poresit progress bar (knihovna nprogress?)
- poresit lokalizaci (Vue-i18n-next ?)
- poresit styly


