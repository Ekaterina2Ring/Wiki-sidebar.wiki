# HTTP Request Count
Kazdy connector, ktery pouziva HTTP clienta, by mel mit registerovane DiagRequestCount KPI (Core) a implementovat potrebne abstract classes.

Konkretne se jedna o:
- RequestCountHandlerCore
- RequestCountServiceCore

Taktez je samozrejme potreba KPI registerovat a updatovat CalculationFactory v danem connectoru. Manifest pro KPI existuje jako soucast Core manifestu.

## RequestCountHandlerCore
HTTP handler, ktery zkontroluje, zda se poslany request ma zapocitat nebo ne na zaklade absolute path requestu a seznam paths, ktere se maji ignorovat. Protoze kazdy connector ma jine endpoint, ktere nechceme zapocitavat (primarne se jedna o token endpoint), tak je potreba implementovat pro kazdy connector zvlast.

Example:
```
public class RequestCountHandler : RequestCountHandlerCore
{
	public RequestCountHandler(ILogger<RequestCountHandler> logger, IRequestCountService requestCountService)
		: base(logger, requestCountService)
	{
		ignoredPaths =
		[
			"/.well-known/cxone-configuration",
			"/auth/token"
		];
	}
}
```

Handler je pak potreba registerovat jako Transient a pridat na dany HTTP client.
```
public static void RegisterDependencies(IServiceCollection services)
{
	services.AddTransient<RequestCountHandler>();

	services.AddHttpClient<NiceCXoneClient>()
		.AddHttpMessageHandler<RequestCountHandler>();
}
```

## RequestCountServiceCore
Service, ktera trackuje, kolik requestu se udelalo (per endpoint) behem soucasne (a predchozi) minuty, hodiny a dne. Protoze se trackuje denni info a potreba vedet TimeZone, kterou ma kazdy connector ulozenou nekde jinde, tak je potreba implementovat pro kazdy connector zvlast.

Example:
```
public sealed class RequestCountService : RequestCountServiceCore
{
	private readonly IConfigurationService configurationService;

	public RequestCountService(ILogger<RequestCountServiceCore> logger, TimeProvider timeProvider, IConfigurationService configurationService)
		: base(logger, timeProvider)
	{
		this.configurationService = configurationService;
		this.configurationService.ConfigurationChanged += ConfigurationChanged;
		ConfigurationChanged();
	}

	private void ConfigurationChanged()
	{
		if (configurationService.ConnectorConfiguration is null || configurationService.ConnectorConfiguration is not NiceCXoneConfiguration connectorConfiguration)
			return;

		lock (lockObj)
		{
			TimeZoneInfo = ((ConfigurationService)configurationService).Timezone;
		}
	}
}
```

Service je pak potreba registerovat jako Singleton pod IRequestCountService interface.
```
public static void RegisterDependencies(IServiceCollection services)
{
	services.AddSingleton<IRequestCountService, RequestCountService>();
}
```