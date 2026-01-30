Custom Action (CA) muze byt script, EXE nebo DLL, ktere se executene v ramci MSI. WiX ma nejake out-of-the-box CA, ale pokud chceme neco custom custom, tak je treba si to napsat. Nejjednodussi zpusob je pomoci special C# projectu, ktery vygeneruje DLL obsahujici vsechny custom CA a pak udelat v Installator projectu referenci na toto DLL.

# CA Project
Pro vytvoreni noveho CA projectu, staci vytvorit `C# Custom Action Project (WiX v4)` project.

**Note:** Je potreba, aby byla nainstalovana [VS extension](https://devops.2ring.com/2Ring/!ProductBacklog-LBC/_wiki/wikis/!ProductBacklog-LBC.wiki/775/MSI-(Wixtoolset)?anchor=extension).

[[/.attachments/image-4c43ee35-0d5f-4028-8f3c-1e57da7d54b1.png|image.png]]

Toto nam vytvori project, co vypada zhruba takto:

[[/.attachments/image-c1b1f5f1-6e45-4924-a38d-7eadc53d7967.png|image.png]]

**CustomAction1.csproj**
```csharp
<Project Sdk="Microsoft.NET.Sdk">
    <PropertyGroup>
        <TargetFramework>net472</TargetFramework>
    </PropertyGroup>

    <ItemGroup>
        <Content Include="CustomAction.config" CopyToOutputDirectory="PreserveNewest" />
    </ItemGroup>

    <ItemGroup>
        <PackageReference Include="WixToolset.Dtf.CustomAction" Version="4.0.3" />
        <PackageReference Include="WixToolset.Dtf.WindowsInstaller" Version="4.0.3" />
    </ItemGroup>
</Project>
```

**CustomAction.config**
```csharp
<?xml version="1.0" encoding="utf-8" ?>
<configuration>
    <startup useLegacyV2RuntimeActivationPolicy="true">
        <supportedRuntime version="v4.0" sku=".NETFramework,Version=v4.7.2" />
    </startup>
</configuration>
```

**CustomAction.cs**
```csharp
using WixToolset.Dtf.WindowsInstaller;

namespace CustomAction1
{
    public class CustomActions
    {
        [CustomAction]
        public static ActionResult CustomAction1(Session session)
        {
            session.Log("Begin CustomAction1");

            return ActionResult.Success;
        }
    }
}
```

Samozrejme je mozne tuto project template nepouzit a pouzit jinou, ale nasledujici jsou veci, ktere jsou required:
- Project musi targetovat .NET Framework
  - .NET Core / .NET neni supported
- Project musi obsahovat NuGet package `WixToolset.Dtf.CustomAction`
- Project musi obsahovat NuGet package `WixToolset.Dtf.WindowsInstaller`
- Project musi obsahovat a outputovat `CustomAction.config`
  - File se nemuze jmenovat jinak, musi byt `CustomAction.config`
  - [MS Documentation](https://learn.microsoft.com/en-us/dotnet/framework/configure-apps/file-schema/startup/startup-element)
- Custom Actions musi:
  - Byt `public static`
  - Mit return type `WixToolset.Dtf.WindowsInstaller.ActionResult`
  - Mit prave jeden parameter typu `WixToolset.Dtf.WindowsInstaller.Session`
  - Mit attribute typu `WixToolset.Dtf.WindowsInstaller.CustomActionAttribute`

# Installer Project
Abychom mohli volat nase custom CA v ramci MSI, tak je potreba:
- Pridat `ProjectReference` do `.wixproj`
- Pridat `Binary` element do `Package.wxs`
- Pridat `CustomAction` element do jakehokoliv `.wxs` (bud Package nebo UI)

Pridani `ProjectReference` je stejne jako vsude jinde a zajisti nam, ze se custom CA project zbuildi pokazde, kdyz se zbuildi Installer project a zaroven se automaticky vytvori [preprocessor variables](https://wixtoolset.org/docs/v3/votive/votive_project_references/), ktere muzeme vyuzit napriklad pro slozeni cesty k nasemu custom CA DLL.

```xml
<Project Sdk="WixToolset.Sdk/4.0.3">
    ...
    <ItemGroup>
        <ProjectReference Include="..\CustomActions\CustomAction1\CustomAction1.csproj" />
        ...
    </ItemGroup>
    ...
</Project>
```

Pridani `Binary` elementu je potreba, aby se DLL vlozilo do MSI package a protoze potrebujeme referencovat jeho Id attribute, pri vytvareni `CustomAction` elementu.

```xml
<Wix xmlns="http://wixtoolset.org/schemas/v4/wxs"
     xmlns:ui="http://wixtoolset.org/schemas/v4/wxs/ui">
    <Package ...>
        <Binary Id="CustomActions" SourceFile="$(var.CustomAction1.TargetDir)\$(var.CustomAction1.ProjectName).CA.dll" />
        ...
    </Package>
</Wix>
```

**Note:** Je potreba zareferencovat `*.CA.dll`, ktere se automaticky vytvori behem buildu custom CA projectu diky tem required `WixToolset.Dtf` NuGet packagum, jinak nebude fungovat.

`CustomAction` element vypada nasledovne, kde `BinaryRef` je hodnota `Id` attributu `Binary` elementu a `DllEntry` je jmeno C# metody, ktera se executene, kdyz se CA zavola.

```xml
<CustomAction Id="CA_CustomAction1" BinaryRef="CustomActions" DllEntry="CustomAction1" Execute="immediate" />
```