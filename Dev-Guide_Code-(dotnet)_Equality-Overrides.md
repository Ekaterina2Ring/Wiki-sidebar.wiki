Resources:  
https://learn.microsoft.com/en-us/dotnet/api/system.iequatable-1?view=net-8.0  
https://learn.microsoft.com/en-us/dotnet/api/system.object.gethashcode?view=net-8.0  
https://sasan-salem.medium.com/mystery-of-equality-in-c-iequatable-t-iequalitycomparer-t-icomparable-t-icomparer-t-ab98bd2fe541  

TL;DR;  
- Reference types
  - Override the `Equals` method only if you need to compare objects by value.
  - When overriding the `Equals` method you should override the `GetHashCode` method.
    - The logic for `Equals` and `GetHashCode` methods should match.
  - When overriding the `Equals` method you should implement `IEquatable<T>` interface.
    - This will create a static `EqualityComparer<T>` for the default implementation, which allocates around 400 bytes, but:
      - It makes it clear the object overrides the `Equals` method.
      - It allows some collection methods to call the type specific `Equals` method and avoid casting to `object`.
  - When implementing the `IEquatable<T>` interface you should also override the equality operators.
- Value types
  - Always override the `Equals` method and implement the `IEquatable<T>` interface.

Example:
```csharp
public class Person: IEquatable<Person>
{
    public string Id { get; set; }
    public string Name { get; set; }

    public override bool Equals(object obj)
    {
        return Equals(obj as Person);
    }

    public bool Equals(Person other)
    {
        if (other is null)
            return false;

        return Id == other.Id &&
               Name == other.Name;
    }

    public override int GetHashCode()
    {
        return HashCode.Combine
        (
            Id,
            Name
        );
    }

    public static bool operator ==(Person left, Person right)
    {
        return EqualityComparer<Person>.Default.Equals(left, right);
    }

    public static bool operator !=(Person left, Person right)
    {
        return !(left == right);
    }
}
```

Note: For some types it might be worth to call the `ReferenceEquals` method before checking for `null` in the `Equals` method.

---

# GetHashCode
When overriding the `GetHashCode` method:
- When the calculation uses exactly one item, you should call the `GetHashCode` method.
- When the calculation uses between two and eight items, you should call the `HashCode.Combine` static method.
- When the calculation uses more than eight items, you should create new `HashCode` instance, sequentially call the `Add` method and finally call the `ToHashCode` method.

Example 1:
```csharp
public override int GetHashCode()
{
    return Property1.GetHashCode();
}
```

Example 2:
```csharp
public override int GetHashCode()
{
    return HashCode.Combine(Property1, Property2, Property3);
}
```

Example 3:
```csharp
public override int GetHashCode()
{
    HashCode hashCode = new();

    hashCode.Add(Property1);
    hashCode.Add(Property2);
    hashCode.Add(Property3);
    hashCode.Add(Property4);
    hashCode.Add(Property5);
    hashCode.Add(Property6);
    hashCode.Add(Property7);
    hashCode.Add(Property8);
    hashCode.Add(Property9);

    return hashCode.ToHashCode();
}
```

---

# Collections
For comparing collections you can use the `CollectionEqual` extension methods from the `Core` project, which acts as a wrapper around `SequenceEqual`.

Example:
```csharp
public static bool CollectionEqual<T>(this T[] first, T[] second, IEqualityComparer<T> comparer = null)
{
    if (ReferenceEquals(first, second))
        return true;

    if (first is null || second is null)
        return false;

    if (first.Length != second.Length)
        return false;

    return first.SequenceEqual(second, comparer);
}
```

Note: Two collections with the same items, but in different order will produce `false`.

For getting collection hash code, you can use the `GetHashCodeFromCollectionValues` extension methods from the `Core` project.

Example:
```csharp
public static int GetHashCodeFromCollectionValues<T>(this T[] collection, IEqualityComparer<T> comparer = null)
{
    HashCode hashCode = new();

    for (int i = 0; i < collection?.Length; i++)
    {
        hashCode.Add(collection[i], comparer);
    }

    return hashCode.ToHashCode();
}
```