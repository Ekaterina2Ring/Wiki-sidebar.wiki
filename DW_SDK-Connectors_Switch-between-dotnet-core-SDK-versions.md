https://stackoverflow.com/questions/42077229/switch-between-dotnet-core-sdk-versions
https://docs.microsoft.com/cs-cz/dotnet/core/versions/selection
https://docs.microsoft.com/cs-cz/dotnet/core/tools/dotnet-publish


List available SDKs
`dotnet --list-sdks`

In project root run command
`dotnet new globaljson`

Update file `global.json`
```
{
  "sdk": {
    "version": "3.1.422"
  }
}
```

Run `dotnet --version` to verify
