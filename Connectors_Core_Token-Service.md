# Token Service
Kazdy connector, ktery pouziva nejakou formu access tokenu pro API requesty, by mel implementovat TokenServiceCore<T> abstract class.

Ucel teto class je, vratit validni token z interniho token poolu a pokud zadny takovy neexistuje, tak ho ziskat (API request), ulozit do token poolu a vratit. Class podporuje moznost mit vice aktivnich tokenu zaroven podle nastaveni connectoru (default = 1) a request limit (interni) per token. Request limit je defaultne disabled a pokud je ho potreba, tak je potreba prepsat MAX_REQUESTS_PER_TOKEN property. Pokud se request limit pouziva a vsechny tokeny v poolu jsou na limitu, tak metoda pro ziskani validniho tokenu bude cekat maximalne 30sec na 'uvolneni' tokenu a pokud se tak nestane, tak se vyhodi TimeoutException.

Kazda implementace musi minimalne nastavit serializer context pro dany token type.

Example:
```
public sealed class TokenService : TokenServiceCore<RefreshTokenCore>
{
	public TokenService(ILogger<TokenService> logger, IConfigurationService configurationService, TimeProvider timeProvider) :
		base(logger, configurationService, timeProvider)
	{
		serializerContext = TokensSerializerContext.Default.RefreshTokenCore;
	}
}
```

Ale kazdy connector ma svoje male specialitky. Dulezite je, aby se pouzil semaphore, pokud se manipuluje s token poolem !!! Ale je potreba myslet na deadlocky!