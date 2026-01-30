# Installer-Project


# New Project
Pro vytvoreni noveho Installer (.msi) projectu, staci vytvorit `MSI Package (WiX v4)` project.

Note: Je potreba, aby byla nainstalovana [VS extension](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/775/MSI-(Wixtoolset)?anchor=extension).

[[/.attachments/image-1c831c72-68d7-4315-997f-32c138af487b.png|image.png]]

# NuGet Packages
- WixToolset.Heat - Slouzi k 'harvestovani' souboru, i.e. aby se automaticky zkopiroval output referencovanych projectu a byl soucasti instalatoru
- WixToolset.UI.wixext - UI extensions
- WixToolset.Util.wixext - Util extensions

# Project References
## Application
Pridani project reference pro application, pro ktery dany instalator slouzi vypada nasledovne:

```xml
<ItemGroup>
    <ProjectReference Include="..\PowerTool\PowerToolClient\PowerToolClient.csproj" Publish="true" />
    <HarvestDirectory Include="$(IntermediateOutputPath)\publish\PowerToolClient">
        <ComponentGroupName>PowerToolClient</ComponentGroupName>
        <DirectoryRefId>INSTALLFOLDER</DirectoryRefId>
        <SuppressRootDirectory>true</SuppressRootDirectory>
        <SuppressRegistry>true</SuppressRegistry>
    </HarvestDirectory>
</ItemGroup>
```

Key points:
- `ProjectReference`
  - `Publish` attribute je specialita WiX a je potreba pokud application bezi na .NET X, aby se misto buildu udelal publish
- `HarvestDirectory` specifikuje directory, ktera se zkopiruje jako 'output'
  - `ComponentGroupName` specifikuje ID, ktere se pouziva ve WiX projectu pro referenci tohoto outputu
  - `DirectoryRefId` specifikuje ID slozky, ktere se pouziva ve WiX projectu pro referenci, kam se dany output zkopiruje behem instalace
 
## Custom Actions
Pridani project reference pro application, pro ktery dany instalator slouzi vypada nasledovne:

```xml
<ItemGroup>
    <ProjectReference Include="..\CustomActions\WixCustomActions\WixCustomActions.csproj" />
</ItemGroup>
```

Note: Je velice pravdepodobne, ze aby se CA spravne zkopirovala, tak Installer Project musi mit `WixToolset.Heat` NuGet package.