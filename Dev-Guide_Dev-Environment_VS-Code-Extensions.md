[[_TOC_]]

Tyto extensions by mohli byt usefull, ale nezkousel sem.
- [vs-code-solution-explorer](https://marketplace.visualstudio.com/items?itemName=fernandoescolar.vscode-solution-explorer)
- [SQL Database Projects](https://marketplace.visualstudio.com/items?itemName=ms-mssql.sql-database-projects-vscode)
- [SQL Formatter VSCode](https://marketplace.visualstudio.com/items?itemName=ReneSaarsoo.sql-formatter-vsc)
- [EditorConfig for VS Code](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)

---

# Rust
## Rust Analyzer
Required

Support pro Rust. Bez tohoto se muze rovnou psat v notepadu.

Marketplace: https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer
License: https://marketplace.visualstudio.com/items/rust-lang.rust-analyzer/license

## Even Better TOML
Optional

Support pro TOML, coz je v nasem pripade pouze `Cargo.toml`, ktery by nemelo byt treba editovat nejak casto, takze N2H.

Marketplace: https://marketplace.visualstudio.com/items?itemName=tamasfe.even-better-toml
License: https://marketplace.visualstudio.com/items/tamasfe.even-better-toml/license

## C/C++
Required

Debugger pro C/C++ vcetne Rust. Teoreticky lze pouzit [CodeLLDB](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=codelldb) extension, ale na Windows je tato recommended.

Marketplace: https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools
License: https://marketplace.visualstudio.com/items/ms-vscode.cpptools/license

## CodeLLDB
Optional

Alternativa k [C/C++]() extension. Osobne se mi v ni debuguje lepe, ale muze se stat, ze behem `step over` se debugger zacne snazit otevrit 'file' pro ffi_free_string na cemz se to cely zasekne a je potreba restartovat cely VS Code. Pokud nekdo vi, jak tuto issue vyresit, tak povezte.

Marketplace: https://marketplace.visualstudio.com/items?itemName=vadimcn.vscode-lldb
License: https://github.com/vadimcn/codelldb?tab=MIT-1-ov-file#readme

---

# .NET
## C#
Required

Support pro C#. Bez tohoto se muze rovnou psat v notepadu.

Marketplace: https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp
License: https://marketplace.visualstudio.com/items/ms-dotnettools.csharp/license

## .NET Install Tool
Required

Vyzaduje [C#](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=c%23) extension. Melo by automaticky nainstalovat required .NET runtime.

Marketplace: https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.vscode-dotnet-runtime
License: https://marketplace.visualstudio.com/items/ms-dotnettools.vscode-dotnet-runtime/license

## .NET Test Provider / Explorer
Optional

Support pro xUnit testy + UI. Bez tohoto se testy musi poustet bud pres console nebo pomoci [C#](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=c%23) extension, ktera ma gutters pro `Run Test` a `Debug Test` u testovacich metod a jejich classes, ale zadne GUI.

Note: Jedna se o fork [.NET Core Test Explorer](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=.net-core-test-explorer), ktera ma navic vypnutou telemetry by default a pouziva VS Code built-in UI.

Marketplace: https://marketplace.visualstudio.com/items?itemName=jcamp.dotnet-test-provider-explorer
License: https://marketplace.visualstudio.com/items/jcamp.dotnet-test-provider-explorer/license

## .NET Core Test Explorer
Optional

Support pro xUnit testy + UI. Bez tohoto se testy musi poustet bud pres console nebo pomoci [C#](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=c%23) extension, ktera ma gutters pro `Run Test` a `Debug Test` u testovacich metod a jejich classes, ale zadne GUI.

Marketplace: https://marketplace.visualstudio.com/items?itemName=formulahendry.dotnet-test-explorer
License: https://marketplace.visualstudio.com/items/formulahendry.dotnet-test-explorer/license

## Visual NuGet
Optional

Support pro NuGet package management. Bez tohoto se NuGet packages musi pridavat pres console nebo manual .csproj edit.

Marketplace: https://marketplace.visualstudio.com/items?itemName=FullStackSpider.visual-nuget
License: https://marketplace.visualstudio.com/items/FullStackSpider.visual-nuget/license

## NuGet Package Manager GUI
Optional

Support pro NuGet package management. Bez tohoto se NuGet packages musi pridavat pres console nebo manual .csproj edit.

Marketplace: https://marketplace.visualstudio.com/items?itemName=aliasadidev.nugetpackagemanagergui
License: https://marketplace.visualstudio.com/items/aliasadidev.nugetpackagemanagergui/license

## NuGet Gallery
Optional

Support pro NuGet package management. Bez tohoto se NuGet packages musi pridavat pres console nebo manual .csproj edit.

Marketplace: https://marketplace.visualstudio.com/items?itemName=patcx.vscode-nuget-gallery
License: https://github.com/pcislo/vscode-nuget-gallery?tab=MIT-1-ov-file#readme

---

# GraphQL
## GraphQL Syntax Highlighting
Optional

Syntax highlighting pro GraphQL. Optional, protoze GraphQL queries dava smysl psat v Postmanovi / Insomnii a pak jenom vykopirovat.

Marketplace: https://marketplace.visualstudio.com/items?itemName=GraphQL.vscode-graphql-syntax
License: https://marketplace.visualstudio.com/items/GraphQL.vscode-graphql-syntax/license

---

# General
## Better Comments
Optional

Barvicky pro comments... dobre aby napriklad `TODO` a `Note` byly lepe videt.

Marketplace: https://marketplace.visualstudio.com/items?itemName=aaron-bond.better-comments
License: https://marketplace.visualstudio.com/items/aaron-bond.better-comments/license

## VS Code Icons
Optional

Folder / File icons pro Explorer view.

Marketplace: https://marketplace.visualstudio.com/items?itemName=vscode-icons-team.vscode-icons
License: https://marketplace.visualstudio.com/items/vscode-icons-team.vscode-icons/license

## Strict Whitespace
Optional

Highlightuje trailing whitespace (ktere by se melo odstranit automaticky na save, kvuli workspace / user settings) a mixed identation, i.e. tabs + spaces ve stejnym radku.

Marketplace: https://marketplace.visualstudio.com/items?itemName=sidp.strict-whitespace
License: https://marketplace.visualstudio.com/items/sidp.strict-whitespace/license

## Error Lens
Optional

Lepsi error highlighting.

Marketplace: https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens
License: https://marketplace.visualstudio.com/items/usernamehw.errorlens/license

## Code Spell Checker
Optional

Spell check... that's it.

Marketplace: https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker
License: https://marketplace.visualstudio.com/items/streetsidesoftware.code-spell-checker/license

## Code Spell Checker - Czech
Optional

Czech dictionary pro [Code Spell Checker](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki?wikiVersion=GBwikiMaster&_a=edit&pagePath=/Development%20Environment/VS%20Code%20Extensions&pageId=881&anchor=code-spell-checker) extension.

Marketplace: https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker-czech
License: https://marketplace.visualstudio.com/items/streetsidesoftware.code-spell-checker-czech/license