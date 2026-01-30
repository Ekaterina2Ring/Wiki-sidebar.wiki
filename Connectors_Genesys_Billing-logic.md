# General info

[Link to ReadMe and original SL code](https://devops.2ring.com/2Ring/DW/_git/DWX?version=GB2410-dev&path=/projects/tools/Connectors/GenesysBilling)

## Logic in two words:

The code checks each user's presence for every interval and considers them online if they were not offline for the entire interval. It then counts how many users were online in each interval and, for every pair of consecutive intervals, takes the lower of the two counts. Finally, it returns the highest of these minimum values — the peak number of users who stayed online across two back-to-back intervals.

## Logic step-by-step

```
var userIds = UserService.GetUserIds(config.QueueLicenseFilters);

            HighWatermarkService.CalculateAndPrint(userIds, config);
```

Where QueueLicenseFilters = 
   
```
"Sales",
        "Support"
```


And config = 

```
{
    "apiUrl": "https://api.mypurecloud.de",
    "clientId": "d564ec99-6812-4913-99cd-e6e465abca96",
    "clientSecret": "_xSK7gV2yacxyuT64Ra-hrJPEWXHbg1xzBGrtnmLfq0",
    "queueLicenseFilters": [
        "Sales",
        "Support"
    ],
    "intervalSize": 15
}
```


Then we make filter, where we search for userIds that match the QueueLisenceFilter:

```
private static IEnumerable<UserAggregateQueryFilter> GetFilter(HashSet<string> agentIds)
        {
            // max 100 ids allowed in user aggregates query
            var splittedIds = agentIds.Split(100);

            var predicates = splittedIds.Select(ids =>
                ids.Select(agentId => new UserAggregateQueryPredicate
                    {
                        Dimension = UserAggregateQueryPredicate.DimensionEnum.Userid,
                        Type = UserAggregateQueryPredicate.TypeEnum.Dimension,
                        _Operator = UserAggregateQueryPredicate.OperatorEnum.Matches,
                        Value = agentId
                    })
                    .ToList()
            );
```

Based on that filter we create new filter, where we: group results based on userIds, that have as metrics system presence data (Tsystempresence) and filter it after the filter before, also applying Intervals (Granularity = "PT15M" || "PT30M" || "PT1H"; and the intervaltime from config file)

```
return new UserAggregationQuery
                {
                    Granularity = config.GenesysInterval,
                    GroupBy = new List<UserAggregationQuery.GroupByEnum> { UserAggregationQuery.GroupByEnum.Userid },
                    Metrics = new List<UserAggregationQuery.MetricsEnum>
                    {
                        UserAggregationQuery.MetricsEnum.Tsystempresence
                    },
                    Interval = intervalData.Interval,
                    Filter = filter
                };
```


For every user we make a post request to AnalyticsApi: 

```
var userAggregatesData = api.PostAnalyticsUsersAggregatesQuery(query);
```


Which returns: 

```
{
  "results": [
    {
      "group": {
        "": ""
      },
      "data": [
        {
          "interval": "",
          "metrics": [
            {
              "metric": "",
              "qualifier": "",
              "stats": {
                "max": 0,
                "min": 0,
                "count": 0,
                "countNegative": 0,
                "countPositive": 0,
                "sum": 0,
                "current": 0,
                "ratio": 0,
                "numerator": 0,
                "denominator": 0,
                "target": 0,
                "p95": 0,
                "p99": 0
              }
            }
          ],
          "views": [
            {
              "name": "",
              "stats": ""
            }
          ]
        }
      ]
    }
  ]
}
```


After that we store the presence status of each user in a Dictionary<string, bool>()
We check if user is not offline, then set it's presense to true.
If he's offline now, BUT was online during the current interval, he's also set to true:


```
foreach (var data in item.Data)
                    {
                        var offlineMetric = data.Metrics.FirstOrDefault(x =>
                            x.Metric == "tSystemPresence" && x.Qualifier == "OFFLINE"
                        );
                        if (offlineMetric == null)
                            userData.Add(data.Interval, true);
                        else
                        {
                            userData.Add(data.Interval, offlineMetric.Stats.Sum != config.MillisInInterval);
                        }
                    }
```


Then we count++ if user was online
AND
we compare two consecutive interval, find the Math.Min of online agents and compare it to previous max (which is Math.Min of online agents too):


```
for (int i = 0; i < intervals.Count; i++)
            {
                var intervalStart = intervals[i];
                var count = 0;
                foreach (var user in data)
                {
                    if (user.Value.ContainsKey(intervalStart) && user.Value[intervalStart])
                        count++;
                }
                onlineAgents.Add(count);
            }

            int max = 0;
            for (int i = 0; i < onlineAgents.Count - 1; i++)
            {
                int current = onlineAgents[i];
                int next = onlineAgents[i + 1];

                int currentMax = Math.Min(current, next);

                max = Math.Max(max, currentMax);
            }

            return max;
```
