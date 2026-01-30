[[_TOC_]]

# Utf8JsonReader
Some examples of how to deserialize a GetActiveTasks GraphQL response using Utf8JsonReader, though they are not quite complete. The only advantage of using Utf8JsonReader over JsonDocument is that you can save like maybe 200 bytes, which is kind of whatever, and the you have access to ValueSpan of a token.

The ValueSpan could have relatively big impact if we ever decided to have some string caching. Imagine having an internal cache for strings which 99% of the time will have the same lifetime as the application, but are not known during compile time, e.g. QueueId or AgentId. If there was such a cache and you could check it using `ReadOnlySpan<byte>`, when deserializing you would be able to completelly avoid a string allocation and just return the string from cache, which would not only bring down the memory allocations during deserialization, but also the total application memory for long lived objects as you would have less duplicate strings.

The disadvatage of using Utf8JsonReader over JsonDocument is verbosity (though the majority could be code generated), complexity because of its forward-only nature and having to deal with fetching new data from the stream into a buffer.

## TaskRecord Option1
```csharp
using System;
using System.Buffers;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using TwoRing.DW.Services.Connectors.Wxcc.DataObjects.Api.Search;
using TwoRing.DW.Services.Connectors.Wxcc.Extensions;

namespace TwoRing.DW.Services.Connectors.Wxcc.Services.Clients.Serializers;

// TODO: ValueTextEquals is recommended over ValueSpan.SequenceEqual
// TODO: Using ValueTextEquals with strings over ValueSpan.SequenceEqual increases the deserialization time by 100%
// TODO: Using ValueTextEquals with spans over ValueSpan.SequenceEqual increases the deserialization time by 50%
// Note: This should get stack-allocated because of 'ref struct'
public readonly ref struct SearchResponseTaskRecordSerializer_ValueSpan
{
	private static ReadOnlySpan<byte> PROPERTY_NAME_DATA => new byte[] { (byte)'d', (byte)'a', (byte)'t', (byte)'a' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_TASK_DETAILS => new byte[] { (byte)'t', (byte)'a', (byte)'s', (byte)'k', (byte)'D', (byte)'e', (byte)'t', (byte)'a', (byte)'i', (byte)'l', (byte)'s' };

	private static ReadOnlySpan<byte> PROPERTY_NAME_PAGE_INFO => new byte[] { (byte)'p', (byte)'a', (byte)'g', (byte)'e', (byte)'I', (byte)'n', (byte)'f', (byte)'o' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_HAS_NEXT_PAGE => new byte[] { (byte)'h', (byte)'a', (byte)'s', (byte)'N', (byte)'e', (byte)'x', (byte)'t', (byte)'P', (byte)'a', (byte)'g', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_END_CURSOR => new byte[] { (byte)'e', (byte)'n', (byte)'d', (byte)'C', (byte)'u', (byte)'r', (byte)'s', (byte)'o', (byte)'r' };

	private static ReadOnlySpan<byte> PROPERTY_NAME_TASKS => new byte[] { (byte)'t', (byte)'a', (byte)'s', (byte)'k', (byte)'s' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_ID => new byte[] { (byte)'i', (byte)'d' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_NAME => new byte[] { (byte)'n', (byte)'a', (byte)'m', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_STATUS => new byte[] { (byte)'s', (byte)'t', (byte)'a', (byte)'t', (byte)'u', (byte)'s' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_OWNER => new byte[] { (byte)'o', (byte)'w', (byte)'n', (byte)'e', (byte)'r' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_LAST_QUEUE => new byte[] { (byte)'l', (byte)'a', (byte)'s', (byte)'t', (byte)'Q', (byte)'u', (byte)'e', (byte)'u', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CHANNEL_TYPE => new byte[] { (byte)'c', (byte)'h', (byte)'a', (byte)'n', (byte)'n', (byte)'e', (byte)'l', (byte)'T', (byte)'y', (byte)'p', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_ORIGIN => new byte[] { (byte)'o', (byte)'r', (byte)'i', (byte)'g', (byte)'i', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_DESTINATION => new byte[] { (byte)'d', (byte)'e', (byte)'s', (byte)'t', (byte)'i', (byte)'n', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_DIRECTION => new byte[] { (byte)'d', (byte)'i', (byte)'r', (byte)'e', (byte)'c', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CREATED_TIME => new byte[] { (byte)'c', (byte)'r', (byte)'e', (byte)'a', (byte)'t', (byte)'e', (byte)'d', (byte)'T', (byte)'i', (byte)'m', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONFERENCE_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'f', (byte)'e', (byte)'r', (byte)'e', (byte)'n', (byte)'c', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONNECTED_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'n', (byte)'e', (byte)'c', (byte)'t', (byte)'e', (byte)'d', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONSULT_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'s', (byte)'u', (byte)'l', (byte)'t', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONSULT_TO_QUEUE_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'s', (byte)'u', (byte)'l', (byte)'t', (byte)'T', (byte)'o', (byte)'Q', (byte)'u', (byte)'e', (byte)'u', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_HOLD_DURATION => new byte[] { (byte)'h', (byte)'o', (byte)'l', (byte)'d', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_QUEUE_DURATION => new byte[] { (byte)'q', (byte)'u', (byte)'e', (byte)'u', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_RINGING_DURATION => new byte[] { (byte)'r', (byte)'i', (byte)'n', (byte)'g', (byte)'i', (byte)'n', (byte)'g', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_SELFSERVICE_DURATION => new byte[] { (byte)'s', (byte)'e', (byte)'l', (byte)'f', (byte)'s', (byte)'e', (byte)'r', (byte)'v', (byte)'i', (byte)'c', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };

	public static SearchResponse<TaskRecord> Deserialize(Stream stream)
	{
		// TODO: How would this work with resizing???
		// Note: Borrow an already allocated array to use as a buffer
		byte[] buffer = ArrayPool<byte>.Shared.Rent(8192);

		try
		{
			int bytesRead = stream.Read(buffer);

			// Note: If the stream contained no data, we return
			if (bytesRead == 0)
				return null;

			// TODO: Handle BOM? JSON should not contain it https://www.rfc-editor.org/rfc/rfc7159#section-8.1
			// ReadOnlySpan<byte> UTF8_BOM = new byte[] { 0xEF, 0xBB, 0xBF };

			// Note: Create a new reader over the buffer
			Utf8JsonReader reader = new(buffer.AsSpan(0, bytesRead), false, default);

			return Deserialize(ref reader, stream, ref buffer, ref bytesRead);
		}
		finally
		{
			// Note: Return the borrowed array
			ArrayPool<byte>.Shared.Return(buffer);
		}
	}

	public static SearchResponse<TaskRecord> Deserialize(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		SearchResponse<TaskRecord> returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueSpan.SequenceEqual(PROPERTY_NAME_DATA) is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueSpan.SequenceEqual(PROPERTY_NAME_TASK_DETAILS) is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data.Task ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 2)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_PAGE_INFO))
				{
					returnValue.Data.Task.PageInfo = DeserializePageInfo(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_TASKS))
				{
					returnValue.Data.Task.Tasks = DeserializeTaskRecordList(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on PageInfo if we pass in CurrentDepth for break
	public static PageInfo DeserializePageInfo(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		PageInfo returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_END_CURSOR))
				{
					returnValue.EndCursor = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_HAS_NEXT_PAGE))
				{
					returnValue.HasNextPage = reader.ReadAndGetBoolean(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on TaskRecord if we pass in CurrentDepth for break
	public static List<TaskRecord> DeserializeTaskRecordList(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		List<TaskRecord> returnValue = null;
		TaskRecord returnValueItem = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartArray)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndArray && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.StartObject && reader.CurrentDepth == 4)
			{
				returnValueItem = new();
				continue;
			}

			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 4 && returnValueItem is not null)
			{
				returnValue.Add(returnValueItem);
				returnValueItem = null;
				continue;
			}

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CHANNEL_TYPE))
				{
					returnValueItem.ChannelType = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CONFERENCE_DURATION))
				{
					returnValueItem.ConferenceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CONNECTED_DURATION))
				{
					returnValueItem.ConnectedDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CONSULT_DURATION))
				{
					returnValueItem.ConsultDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CONSULT_TO_QUEUE_DURATION))
				{
					returnValueItem.ConsultToQueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_CREATED_TIME))
				{
					returnValueItem.CreatedTime = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_DESTINATION))
				{
					returnValueItem.Destination = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_DIRECTION))
				{
					returnValueItem.Direction = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_HOLD_DURATION))
				{
					returnValueItem.HoldDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_ID))
				{
					returnValueItem.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_LAST_QUEUE))
				{
					returnValueItem.Queue = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_ORIGIN))
				{
					returnValueItem.Origin = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_OWNER))
				{
					returnValueItem.Owner = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_QUEUE_DURATION))
				{
					returnValueItem.QueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_RINGING_DURATION))
				{
					returnValueItem.RingingDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_SELFSERVICE_DURATION))
				{
					returnValueItem.SelfserviceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_STATUS))
				{
					returnValueItem.State = reader.ReadAndGetTaskState(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on ObjectField if we pass in CurrentDepth for break
	public static ObjectField DeserializeObjectField(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		ObjectField returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 5)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_ID))
				{
					returnValue.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueSpan.SequenceEqual(PROPERTY_NAME_NAME))
				{
					returnValue.Name = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}
}
```

## TaskRecord Option2
```csharp
using System;
using System.Buffers;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using TwoRing.DW.Services.Connectors.Wxcc.DataObjects.Api.Search;
using TwoRing.DW.Services.Connectors.Wxcc.Extensions;

namespace TwoRing.DW.Services.Connectors.Wxcc.Services.Clients.Serializers;

// TODO: ValueTextEquals is recommended over ValueSpan.SequenceEqual
// TODO: Using ValueTextEquals with strings over ValueSpan.SequenceEqual increases the deserialization time by 100%
// TODO: Using ValueTextEquals with spans over ValueSpan.SequenceEqual increases the deserialization time by 50%
// Note: This should get stack-allocated because of 'ref struct'
public readonly ref struct SearchResponseTaskRecordSerializer_ValueTextEquals_Span
{
	private static ReadOnlySpan<byte> PROPERTY_NAME_DATA => new byte[] { (byte)'d', (byte)'a', (byte)'t', (byte)'a' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_TASK_DETAILS => new byte[] { (byte)'t', (byte)'a', (byte)'s', (byte)'k', (byte)'D', (byte)'e', (byte)'t', (byte)'a', (byte)'i', (byte)'l', (byte)'s' };

	private static ReadOnlySpan<byte> PROPERTY_NAME_PAGE_INFO => new byte[] { (byte)'p', (byte)'a', (byte)'g', (byte)'e', (byte)'I', (byte)'n', (byte)'f', (byte)'o' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_HAS_NEXT_PAGE => new byte[] { (byte)'h', (byte)'a', (byte)'s', (byte)'N', (byte)'e', (byte)'x', (byte)'t', (byte)'P', (byte)'a', (byte)'g', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_END_CURSOR => new byte[] { (byte)'e', (byte)'n', (byte)'d', (byte)'C', (byte)'u', (byte)'r', (byte)'s', (byte)'o', (byte)'r' };

	private static ReadOnlySpan<byte> PROPERTY_NAME_TASKS => new byte[] { (byte)'t', (byte)'a', (byte)'s', (byte)'k', (byte)'s' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_ID => new byte[] { (byte)'i', (byte)'d' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_NAME => new byte[] { (byte)'n', (byte)'a', (byte)'m', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_STATUS => new byte[] { (byte)'s', (byte)'t', (byte)'a', (byte)'t', (byte)'u', (byte)'s' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_OWNER => new byte[] { (byte)'o', (byte)'w', (byte)'n', (byte)'e', (byte)'r' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_LAST_QUEUE => new byte[] { (byte)'l', (byte)'a', (byte)'s', (byte)'t', (byte)'Q', (byte)'u', (byte)'e', (byte)'u', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CHANNEL_TYPE => new byte[] { (byte)'c', (byte)'h', (byte)'a', (byte)'n', (byte)'n', (byte)'e', (byte)'l', (byte)'T', (byte)'y', (byte)'p', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_ORIGIN => new byte[] { (byte)'o', (byte)'r', (byte)'i', (byte)'g', (byte)'i', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_DESTINATION => new byte[] { (byte)'d', (byte)'e', (byte)'s', (byte)'t', (byte)'i', (byte)'n', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_DIRECTION => new byte[] { (byte)'d', (byte)'i', (byte)'r', (byte)'e', (byte)'c', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CREATED_TIME => new byte[] { (byte)'c', (byte)'r', (byte)'e', (byte)'a', (byte)'t', (byte)'e', (byte)'d', (byte)'T', (byte)'i', (byte)'m', (byte)'e' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONFERENCE_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'f', (byte)'e', (byte)'r', (byte)'e', (byte)'n', (byte)'c', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONNECTED_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'n', (byte)'e', (byte)'c', (byte)'t', (byte)'e', (byte)'d', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONSULT_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'s', (byte)'u', (byte)'l', (byte)'t', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_CONSULT_TO_QUEUE_DURATION => new byte[] { (byte)'c', (byte)'o', (byte)'n', (byte)'s', (byte)'u', (byte)'l', (byte)'t', (byte)'T', (byte)'o', (byte)'Q', (byte)'u', (byte)'e', (byte)'u', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_HOLD_DURATION => new byte[] { (byte)'h', (byte)'o', (byte)'l', (byte)'d', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_QUEUE_DURATION => new byte[] { (byte)'q', (byte)'u', (byte)'e', (byte)'u', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_RINGING_DURATION => new byte[] { (byte)'r', (byte)'i', (byte)'n', (byte)'g', (byte)'i', (byte)'n', (byte)'g', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };
	private static ReadOnlySpan<byte> PROPERTY_NAME_SELFSERVICE_DURATION => new byte[] { (byte)'s', (byte)'e', (byte)'l', (byte)'f', (byte)'s', (byte)'e', (byte)'r', (byte)'v', (byte)'i', (byte)'c', (byte)'e', (byte)'D', (byte)'u', (byte)'r', (byte)'a', (byte)'t', (byte)'i', (byte)'o', (byte)'n' };

	public static SearchResponse<TaskRecord> Deserialize(Stream stream)
	{
		// TODO: How would this work with resizing???
		// Note: Borrow an already allocated array to use as a buffer
		byte[] buffer = ArrayPool<byte>.Shared.Rent(8192);

		try
		{
			int bytesRead = stream.Read(buffer);

			// Note: If the stream contained no data, we return
			if (bytesRead == 0)
				return null;

			// TODO: Handle BOM? JSON should not contain it https://www.rfc-editor.org/rfc/rfc7159#section-8.1
			// ReadOnlySpan<byte> UTF8_BOM = new byte[] { 0xEF, 0xBB, 0xBF };

			// Note: Create a new reader over the buffer
			Utf8JsonReader reader = new(buffer.AsSpan(0, bytesRead), false, default);

			return Deserialize(ref reader, stream, ref buffer, ref bytesRead);
		}
		finally
		{
			// Note: Return the borrowed array
			ArrayPool<byte>.Shared.Return(buffer);
		}
	}

	public static SearchResponse<TaskRecord> Deserialize(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		SearchResponse<TaskRecord> returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueTextEquals(PROPERTY_NAME_DATA) is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueTextEquals(PROPERTY_NAME_TASK_DETAILS) is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data.Task ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 2)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals(PROPERTY_NAME_PAGE_INFO))
				{
					returnValue.Data.Task.PageInfo = DeserializePageInfo(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_TASKS))
				{
					returnValue.Data.Task.Tasks = DeserializeTaskRecordList(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on PageInfo if we pass in CurrentDepth for break
	public static PageInfo DeserializePageInfo(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		PageInfo returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals(PROPERTY_NAME_END_CURSOR))
				{
					returnValue.EndCursor = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_HAS_NEXT_PAGE))
				{
					returnValue.HasNextPage = reader.ReadAndGetBoolean(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on TaskRecord if we pass in CurrentDepth for break
	public static List<TaskRecord> DeserializeTaskRecordList(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		List<TaskRecord> returnValue = null;
		TaskRecord returnValueItem = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartArray)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndArray && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.StartObject && reader.CurrentDepth == 4)
			{
				returnValueItem = new();
				continue;
			}

			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 4 && returnValueItem is not null)
			{
				returnValue.Add(returnValueItem);
				returnValueItem = null;
				continue;
			}

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals(PROPERTY_NAME_CHANNEL_TYPE))
				{
					returnValueItem.ChannelType = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_CONFERENCE_DURATION))
				{
					returnValueItem.ConferenceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_CONNECTED_DURATION))
				{
					returnValueItem.ConnectedDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_CONSULT_DURATION))
				{
					returnValueItem.ConsultDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_CONSULT_TO_QUEUE_DURATION))
				{
					returnValueItem.ConsultToQueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_CREATED_TIME))
				{
					returnValueItem.CreatedTime = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_DESTINATION))
				{
					returnValueItem.Destination = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_DIRECTION))
				{
					returnValueItem.Direction = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_HOLD_DURATION))
				{
					returnValueItem.HoldDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_ID))
				{
					returnValueItem.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_LAST_QUEUE))
				{
					returnValueItem.Queue = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_ORIGIN))
				{
					returnValueItem.Origin = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_OWNER))
				{
					returnValueItem.Owner = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_QUEUE_DURATION))
				{
					returnValueItem.QueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_RINGING_DURATION))
				{
					returnValueItem.RingingDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_SELFSERVICE_DURATION))
				{
					returnValueItem.SelfserviceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_STATUS))
				{
					returnValueItem.State = reader.ReadAndGetTaskState(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on ObjectField if we pass in CurrentDepth for break
	public static ObjectField DeserializeObjectField(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		ObjectField returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 5)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals(PROPERTY_NAME_ID))
				{
					returnValue.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals(PROPERTY_NAME_NAME))
				{
					returnValue.Name = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}
}
```

## TaskRecord Option3
```csharp
using System;
using System.Buffers;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using TwoRing.DW.Services.Connectors.Wxcc.DataObjects.Api.Search;
using TwoRing.DW.Services.Connectors.Wxcc.Extensions;

namespace TwoRing.DW.Services.Connectors.Wxcc.Services.Clients.Serializers;

// TODO: ValueTextEquals is recommended over ValueSpan.SequenceEqual
// TODO: Using ValueTextEquals with strings over ValueSpan.SequenceEqual increases the deserialization time by 100%
// TODO: Using ValueTextEquals with spans over ValueSpan.SequenceEqual increases the deserialization time by 50%
// Note: This should get stack-allocated because of 'ref struct'
public readonly ref struct SearchResponseTaskRecordSerializer_ValueTextEquals_String
{
	public static SearchResponse<TaskRecord> Deserialize(Stream stream)
	{
		// TODO: How would this work with resizing???
		// Note: Borrow an already allocated array to use as a buffer
		byte[] buffer = ArrayPool<byte>.Shared.Rent(8192);

		try
		{
			int bytesRead = stream.Read(buffer);

			// Note: If the stream contained no data, we return
			if (bytesRead == 0)
				return null;

			// TODO: Handle BOM? JSON should not contain it https://www.rfc-editor.org/rfc/rfc7159#section-8.1
			// ReadOnlySpan<byte> UTF8_BOM = new byte[] { 0xEF, 0xBB, 0xBF };

			// Note: Create a new reader over the buffer
			Utf8JsonReader reader = new(buffer.AsSpan(0, bytesRead), false, default);

			return Deserialize(ref reader, stream, ref buffer, ref bytesRead);
		}
		finally
		{
			// Note: Return the borrowed array
			ArrayPool<byte>.Shared.Return(buffer);
		}
	}

	public static SearchResponse<TaskRecord> Deserialize(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		SearchResponse<TaskRecord> returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueTextEquals("data") is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data ??= new();
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.PropertyName || reader.ValueTextEquals("taskDetails") is false)
			return returnValue;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue.Data.Task ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 2)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals("pageInfo"))
				{
					returnValue.Data.Task.PageInfo = DeserializePageInfo(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("tasks"))
				{
					returnValue.Data.Task.Tasks = DeserializeTaskRecordList(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on PageInfo if we pass in CurrentDepth for break
	public static PageInfo DeserializePageInfo(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		PageInfo returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals("endCursor"))
				{
					returnValue.EndCursor = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("hasNextPage"))
				{
					returnValue.HasNextPage = reader.ReadAndGetBoolean(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on TaskRecord if we pass in CurrentDepth for break
	public static List<TaskRecord> DeserializeTaskRecordList(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		List<TaskRecord> returnValue = null;
		TaskRecord returnValueItem = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartArray)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndArray && reader.CurrentDepth == 3)
				break;

			if (reader.TokenType is JsonTokenType.StartObject && reader.CurrentDepth == 4)
			{
				returnValueItem = new();
				continue;
			}

			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 4 && returnValueItem is not null)
			{
				returnValue.Add(returnValueItem);
				returnValueItem = null;
				continue;
			}

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals("channelType"))
				{
					returnValueItem.ChannelType = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("conferenceDuration"))
				{
					returnValueItem.ConferenceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("connectedDuration"))
				{
					returnValueItem.ConnectedDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("consultDuration"))
				{
					returnValueItem.ConsultDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("consultToQueueDuration"))
				{
					returnValueItem.ConsultToQueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("createdTime"))
				{
					returnValueItem.CreatedTime = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("destination"))
				{
					returnValueItem.Destination = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("direction"))
				{
					returnValueItem.Direction = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("holdDuration"))
				{
					returnValueItem.HoldDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("id"))
				{
					returnValueItem.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("lastQueue"))
				{
					returnValueItem.Queue = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("origin"))
				{
					returnValueItem.Origin = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("owner"))
				{
					returnValueItem.Owner = DeserializeObjectField(ref reader, stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("queueDuration"))
				{
					returnValueItem.QueueDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("ringingDuration"))
				{
					returnValueItem.RingingDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("selfserviceDuration"))
				{
					returnValueItem.SelfserviceDuration = reader.ReadAndGetInt64(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("status"))
				{
					returnValueItem.State = reader.ReadAndGetTaskState(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}

	// TODO: Could be on ObjectField if we pass in CurrentDepth for break
	public static ObjectField DeserializeObjectField(ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		ObjectField returnValue = null;

		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.TokenType is not JsonTokenType.StartObject)
			return returnValue;

		returnValue ??= new();

		while (reader.Read(stream, ref buffer, ref bytesRead))
		{
			if (reader.TokenType is JsonTokenType.EndObject && reader.CurrentDepth == 5)
				break;

			if (reader.TokenType is JsonTokenType.PropertyName)
			{
				if (reader.ValueTextEquals("id"))
				{
					returnValue.Id = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}

				if (reader.ValueTextEquals("name"))
				{
					returnValue.Name = reader.ReadAndGetString(stream, ref buffer, ref bytesRead);
					continue;
				}
			}
		}

		return returnValue;
	}
}
```

## Extensions
```csharp
using System;
using System.IO;
using System.Text.Json;
using TwoRing.DW.Services.Connectors.Wxcc.Enums.Events;

namespace TwoRing.DW.Services.Connectors.Wxcc.Extensions;

// TODO: Could be in Core except ReadAndGetTaskState()
public static class Utf8JsonReaderExtensions
{
	/// <summary>
	///	Reads the next JSON token from the input source.
	///	If the token cannot be read, fetches new data from the stream into the buffer and tries again.
	/// </summary>
	/// <returns><see langword="true"/> if the token was read successfully; <see langword="false"/> if the stream was fully read.</returns>
	public static bool Read(this ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		// Note: Try to read the next token from the reader
		bool tokenRead = reader.Read();

		// Note: If no token was read, we have to fetch new data from the stream
		if (tokenRead is false)
		{
			// Note: If the buffer was NOT fully read, we have to perform some logic before fetching new data
			if (reader.BytesConsumed < buffer.Length)
			{
				int bytesConsumed = (int)reader.BytesConsumed;
				int bytesRemaining = bytesRead - bytesConsumed;

				Span<byte> bufferLeftover = buffer.AsSpan(bytesConsumed, bytesRemaining);

				// Note!: If the buffer leftover has the same length as the buffer,
				// Note!:   the token is too large to be processed and the buffer has to be resized
				if (bufferLeftover.Length == buffer.Length)
				{
					// TODO: Resize array if needed... should not happen though
				}

				bufferLeftover.CopyTo(buffer);
				bytesRead = stream.Read(buffer, bufferLeftover.Length, buffer.Length - bufferLeftover.Length);

				// Note: We have to add the count of leftover bytes to get an accurate number of bytes we are working with
				// Note:   as the Stream.Read() method only returns the number of bytes fetched from the stream
				bytesRead += bufferLeftover.Length;
			}
			// Note: If the buffer was fully read, we can skip some logic and just fetch new data
			else
			{
				bytesRead = stream.Read(buffer);
			}

			// TODO: This probably does not work if the JSON is invalid as we could always have some leftover and be stuck...
			// Note: If no data was read from the stream, we are assuming we have read the whole stream
			// Note!: Exists mainly as an infinite recursion guard
			if (bytesRead == 0)
				return false;

			// Note: Create a new reader over the buffer passing in the previous reader state
			reader = new Utf8JsonReader(buffer.AsSpan(0, bytesRead), bytesRead == 0, reader.CurrentState);

			// Note: Try to read the next token from the reader
			// Note!: Using recursion as it is possible the reader did not get enough data from the stream to read a whole token
			tokenRead = reader.Read(stream, ref buffer, ref bytesRead);
		}

		return tokenRead;
	}

	/// <summary>
	/// Reads the next JSON token and returns its value as a <see langword="bool"/>.
	/// </summary>
	public static bool ReadAndGetBoolean(this ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		reader.Read(stream, ref buffer, ref bytesRead);
		return reader.GetBoolean();
	}

	/// <summary>
	/// Reads the next JSON token and returns its value as a <see langword="long"/>.
	/// </summary>
	public static long ReadAndGetInt64(this ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		reader.Read(stream, ref buffer, ref bytesRead);
		return reader.GetInt64();
	}

	/// <summary>
	/// Reads the next JSON token and returns its value as a <see langword="string"/>.
	/// </summary>
	public static string ReadAndGetString(this ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		reader.Read(stream, ref buffer, ref bytesRead);
		return reader.GetString();
	}

	/// <summary>
	/// Reads the next JSON token and returns its value as a <see cref="TaskState"/>.
	/// <para/>
	/// Does not use <see cref="EnumHelper"/> in order to avoid converting the value to a <see langword="string"/>.
	/// </summary>
	public static TaskState ReadAndGetTaskState(this ref Utf8JsonReader reader, Stream stream, ref byte[] buffer, ref int bytesRead)
	{
		// TODO: Add other ParseValues and not just for GraphQL?
		reader.Read(stream, ref buffer, ref bytesRead);

		if (reader.ValueTextEquals("ivr-connected"))
			return TaskState.NEW;

		if (reader.ValueTextEquals("parked"))
			return TaskState.QUEUED;

		if (reader.ValueTextEquals("connect"))
			return TaskState.OFFERED;

		if (reader.ValueTextEquals("connected"))
			return TaskState.CONNECTED;

		if (reader.ValueTextEquals("on-hold"))
			return TaskState.CONNECTED;

		if (reader.ValueTextEquals("consulting"))
			return TaskState.CONNECTED;

		if (reader.ValueTextEquals("conferencing"))
			return TaskState.CONNECTED;

		if (reader.ValueTextEquals("ended"))
			return TaskState.ENDED;

		return TaskState.UNKNOWN;
	}
}
```