Cast z WXCC kde se jednou za den něco děje (synchronizace dat/cleaning/etc)

```csharp
public void CheckIfSynchronizeTasksWithApi()
{
	if (nextSynchronizationTime < DateTime.UtcNow)
	{
		tasksInitializedByRestAPI = false;
		CalculateNextSynchronizationTime();
	}
}

private void CalculateNextSynchronizationTime()
{
	// NOTE: kopiruje Connector Host logiku (az na posledni radek, ktery je opraveny)
	// TODO: Tohle se dela zbytecne, configuration.TimeZone uz je TimeZoneInfo
	TimeZoneInfo timezone = TimeZoneInfo.FindSystemTimeZoneById(configuration.TimeZone.Id);

	DateTime currentDateTime = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, timezone);
	TimeSpan currentTime = new(currentDateTime.Hour, currentDateTime.Minute, currentDateTime.Second);

	TimeSpan difference = currentTime.Subtract(configuration.CleanupTime);

	if (difference.TotalHours < 0)
		difference = difference.Negate();
	else
		difference = new TimeSpan(24, 0, 0).Subtract(difference);

	DateTime scheduledCleanupTimeInTimeZone = currentDateTime.Add(difference);
	logger.LogDebug($"[TaskStore] Next synchronization time: {scheduledCleanupTimeInTimeZone}.");
	nextSynchronizationTime = TimeZoneInfo.ConvertTimeToUtc(scheduledCleanupTimeInTimeZone, timezone);
}
```

Note: CalculateNextSynchronizationTime() mela v sobe bug, kde spatne pracovala s prechodem na letni cas a vytvarela neexistujici casy

[[/.attachments/image-f10f2b8e-b8a7-401f-8555-2478f4b52291.png|image.png]]
