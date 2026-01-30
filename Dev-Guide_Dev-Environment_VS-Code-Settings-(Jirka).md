Extensions .NET:
- C#
- .NET Install Tool
- .NET Test Provider / Explorer
- Visual NuGet

Extensions Rust:
- Rust Analyzer
- Even Better TOML
- C/C++
- CodeLLDB

Extensions General:
- VS Code Icons
- Better Comments
- Error Lens
- Strict Whitespace
- GraphQL Syntaxt Highlighting

General:
```json
{
    "debug.autoExpandLazyVariables": true,
    "debug.inlineValues": "on",
    "debug.terminal.clearBeforeReusing": true,
    "debug.toolBarLocation": "commandCenter",

    "diffEditor.maxComputationTime": 0,

    "editor.detectIndentation": false,
    "editor.fontFamily": "'Cascadia Code', Consolas, 'Courier New', monospace",
    "editor.guides.bracketPairs": true,
    "editor.insertSpaces": false,
    "editor.maxTokenizationLineLength": 2000000,
    "editor.mouseWheelZoom": true,
    "editor.tabSize": 4,

    "files.eol": "\n",
    "files.trimTrailingWhitespace": true,

    "git.alwaysShowStagedChangesResourceGroup": true,
    "git.autofetch": true,
    "git.branchProtection": [ // Confirmation prompt pri pokusu o commit do master nebo story branches
        "master",
        "**/story"
    ],
    "git.openRepositoryInParentFolders": "always",
    "git.pruneOnFetch": true,
    "git.replaceTagsWhenPull": true,

    "scm.alwaysShowRepositories": true,
    "scm.defaultViewMode": "tree",
    "scm.providerCountBadge": "visible",

    "search.showLineNumbers": true,

    "telemetry.telemetryLevel": "off",

    "window.menuBarVisibility": "visible",
    "window.zoomLevel": 0,

    "workbench.activityBar.iconClickBehavior": "focus",
    "workbench.activityBar.location": "bottom",
    "workbench.editor.doubleClickTabToToggleEditorGroupSizes": "off",
    "workbench.editor.editorActionsLocation": "titleBar",
    "workbench.editor.empty.hint": "hidden",
    "workbench.editor.enablePreview": true,
    "workbench.editor.highlightModifiedTabs": true,
    "workbench.editor.labelFormat": "short",
    "workbench.editor.pinnedTabsOnSeparateRow": false,
    "workbench.editor.preferHistoryBasedLanguageDetection": true,
    "workbench.editor.titleScrollbarSizing": "default",
    "workbench.iconTheme": "vscode-icons", // VS Code Icons extension
    "workbench.panel.defaultLocation": "bottom",
    "workbench.sideBar.location": "right",
    "workbench.statusBar.visible": true,
    "workbench.tree.enableStickyScroll": true,
    "workbench.tree.expandMode": "doubleClick",
    "workbench.tree.indent": 16,
    "workbench.tree.renderIndentGuides": "always",
    "workbench.tree.stickyScrollMaxItemCount": 7
}
```

C# extension:
```json
{
    "csharp.inlayHints.enableInlayHintsForImplicitObjectCreation": true,
    "csharp.inlayHints.enableInlayHintsForImplicitVariableTypes": true,
    "csharp.inlayHints.enableInlayHintsForLambdaParameterTypes": true,
    "csharp.inlayHints.enableInlayHintsForTypes": true,
    "csharp.maxProjectFileCountForDiagnosticAnalysis": 0, 
    "dotnet.backgroundAnalysis.analyzerDiagnosticsScope": "fullSolution",
    "dotnet.backgroundAnalysis.compilerDiagnosticsScope": "fullSolution",
    "dotnet.codeLens.enableTestsCodeLens": false,
    "dotnet.inlayHints.enableInlayHintsForIndexerParameters": true,
    "dotnet.inlayHints.enableInlayHintsForLiteralParameters": true,
    "dotnet.inlayHints.enableInlayHintsForObjectCreationParameters": false,
    "dotnet.inlayHints.enableInlayHintsForOtherParameters": true,
    "dotnet.inlayHints.enableInlayHintsForParameters": true,
    "dotnet.inlayHints.suppressInlayHintsForParametersThatDifferOnlyBySuffix": true,
    "dotnet.inlayHints.suppressInlayHintsForParametersThatMatchArgumentName": true,
    "dotnet.inlayHints.suppressInlayHintsForParametersThatMatchMethodIntent": true,
    "dotnet.preferCSharpExtension": true,
    "omnisharp.enableDecompilationSupport": true,
    "omnisharp.organizeImportsOnFormat": true,
}
```

.NET Test Provider / Explorer:
```json
{   
    "dotnet-test-explorer.testBrowser": "vscode", // Pouziti VS Code UI pro test explorer misto custom
    "dotnet-test-explorer.treeMode": "full", // Aby vypadalo stejne jako ve VS
}
```

Better Comments extension:
Default styles + custom pro `Note`.
```json
{
    "better-comments.tags": [
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#FF2D00",
            "italic": false,
            "strikethrough": false,
            "tag": "!",
            "underline": false
        },
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#3498DB",
            "italic": false,
            "strikethrough": false,
            "tag": "?",
            "underline": false
        },
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#474747",
            "italic": false,
            "strikethrough": true,
            "tag": "//",
            "underline": false
        },
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#FF8C00",
            "italic": false,
            "strikethrough": false,
            "tag": "todo",
            "underline": false
        },
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#98C379",
            "italic": false,
            "strikethrough": false,
            "tag": "*",
            "underline": false
        },
        {
            "backgroundColor": "transparent",
            "bold": false,
            "color": "#98C379",
            "italic": false,
            "strikethrough": false,
            "tag": "note",
            "underline": false
        }
    ]
}
```

VS Code Icons extension:
```json
{
    "vsicons.dontShowNewVersionMessage": true,
    "vsicons.presets.foldersAllDefaultIcon": true, // Aby se nepouzivaly ruzne icons pro folders na zaklade jejich jmena
}
```