## class FriendlyNameAttribute
Attribute for property, that contains friendly name. This name is used to display it somewhere.

```csharp
[FriendlyName("Voice")]
VOICE,

[FriendlyName("Video")]
VIDEO
```


## class ParseValueAttribute
Attribute that contains name from which it can be parsed on something. Typically used for enums.

```csharp
[ParseValue("voice")]
VOICE,

[ParseValue("video")]
VIDEO
```