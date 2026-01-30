[[_TOC_]]

# Connector manifest

Each connector must have their own manifest containing all data, settings, calculations and parameters included with the connector.

Dynamicky se doplnuje `productName` a `productVersion`.

The manifest looks like this:

<PRE class="hljs" style="padding: 15px;background-image:;background-attachment:;background-color: rgba(var(--palette-neutral-8,234, 234, 234),1);color: rgba(var(--palette-neutral-100,0, 0, 0),1);white-space: pre;margin-bottom: 0px;font-size: 14px;font-style: normal;font-weight: 400;letter-spacing: normal;text-align: start;text-indent: 0px;text-transform: none;word-spacing: 0px"><CODE class="json" style="font-family: Menlo, Consolas, &amp;quot;font-size: 12px;background-color: rgba(var(--palette-neutral-8,234, 234, 234),1);padding: 0px">{
    <SPAN class="hljs-attr">"productName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"2Ring DASHBOARDS &amp; WALLBOARDS - Genesys Cloud Connector"</SPAN>, // must match with the product name specified in the IConnector implementation
    <SPAN class="hljs-attr">"productVersion"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"8.3.0"</SPAN>, // must match with the version specified in the IConnector implementation
    <SPAN class="hljs-attr">"isLicensed"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // must match with the isLicensed property in the IConnector implementation
    <SPAN class="hljs-attr">"isTimeZoneRequired"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
    <SPAN class="hljs-attr">"hasMetadata"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
    <SPAN class="hljs-attr">"deploymentMode"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"hosted"</SPAN>, // should always be hosted for these connectors
    <SPAN class="hljs-attr">"dllName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"TwoRing.DW.Services.Connectors.Genesys"</SPAN>,
    <SPAN class="hljs-attr">"lockGridCalculationFunctions"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
    <SPAN class="hljs-attr">"lockKpiCalculationFunctions"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
    <SPAN class="hljs-attr">"lockCalculationParameterTypes"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
    <SPAN class="hljs-attr">"canPullCalculationParameterTypeValues"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // whether enumerable parameters can be refreshed manually from the admin tool
    <SPAN class="hljs-attr">"supportIntervalParameterBasedGrids"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // whether an interval can be specified for grids
    <SPAN class="hljs-attr">"supportColumnMappedFilterParameters"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
    <SPAN class="hljs-attr">"filters"</SPAN>: [ // license filters that can be set in the admin tool
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"queues"</SPAN>,
            <SPAN class="hljs-attr">"displayName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queues"</SPAN>,
            <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Filtering by queue names"</SPAN>,
            <SPAN class="hljs-attr">"itemSeparator"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">","</SPAN>
        }
    ],
    <SPAN class="hljs-attr">"settingGroups"</SPAN>: [
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"API"</SPAN>, // You can specify your connector specific settings here.
            <SPAN class="hljs-attr">"settings"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"systemName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"ApiHost"</SPAN>,
                    <SPAN class="hljs-attr">"displayName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"API Host"</SPAN>,
                    <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Hostname of the Genesys Cloud API endpoint."</SPAN>,
                    <SPAN class="hljs-attr">"valueType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Text"</SPAN>,
                    <SPAN class="hljs-attr">"initialValue"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">""</SPAN>,
                    <SPAN class="hljs-attr">"encrypted"</SPAN>: <SPAN class="hljs-literal">false</SPAN>
                }
            ]
        },
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Calculations"</SPAN>, // Required, connector host will call the IConnector implementation to refresh enumerable parameters every n minutes.
            <SPAN class="hljs-attr">"settings"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"systemName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"ParameterValuesRefreshInterval"</SPAN>,
                    <SPAN class="hljs-attr">"displayName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Parameter Values Refresh Interval (in minutes)"</SPAN>,
                    <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Parameter values refresh interval."</SPAN>,
                    <SPAN class="hljs-attr">"valueType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Numeric"</SPAN>,
                    <SPAN class="hljs-attr">"initialValue"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"15"</SPAN>,
                    <SPAN class="hljs-attr">"encrypted"</SPAN>: <SPAN class="hljs-literal">false</SPAN>
                }
            ]
        },
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Maintenance"</SPAN>, // Required, connector host will call the DW Connector Api at the specified time to perform a cleanup. This gets rid of some leftover data from the database.
            <SPAN class="hljs-attr">"settings"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"systemName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"ScheduledCleanupTime"</SPAN>,
                    <SPAN class="hljs-attr">"displayName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Scheduled Cleanup Time (format: HH:MM)"</SPAN>,
                    <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Time of day at which the connector cleanup procedure is ran. This cleans up any obsolete connector data from the database. The time must be specified in the connector's timezone."</SPAN>,
                    <SPAN class="hljs-attr">"valueType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Text"</SPAN>,
                    <SPAN class="hljs-attr">"initialValue"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"02:00"</SPAN>,
                    <SPAN class="hljs-attr">"encrypted"</SPAN>: <SPAN class="hljs-literal">false</SPAN>
                }
            ]
        }
    ],
    <SPAN class="hljs-attr">"calculationParameterTypes"</SPAN>: [ // All available calculation parameters are specified here
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>,
            <SPAN class="hljs-attr">"isEnumerable"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"lockValues"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{\"key\":\"value\"}"</SPAN>, // anything you want here
            <SPAN class="hljs-attr">"itemSeparator"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">","</SPAN>,
            <SPAN class="hljs-attr">"nameValueSeparator"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">":"</SPAN>
        }
    ],
    <SPAN class="hljs-attr">"gridCalculationFunctions"</SPAN>: [
{
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueGrid"</SPAN>,
            <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue grid description"</SPAN>, // description displayed in the layout editor
            <SPAN class="hljs-attr">"mergeColumns"</SPAN>: [ // list of columns from this gcf that are merge columns. All merge columns are part of the composite primary key. It should contain all columns that uniquely identify a single row in your grid. They are also used to optimize data insertion when inserting a grid into the database. Can be left empty, in which case the grid table is truncated and then new data is inserted.
                <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>
            ],
            <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{\"key\":\"value\"}"</SPAN>, // anything you want here
            <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"lockBuiltInColumns"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"lockParameters"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"includeUsedColumnsInFormulaHash"</SPAN>: <SPAN class="hljs-literal">false</SPAN>, // whether to include columns when calculating the gcf formula hash. If set to true, 2 grids with different columns will result in 2 different gcf formulas.
            <SPAN class="hljs-attr">"parameters"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter"</SPAN>,
                    <SPAN class="hljs-attr">"type"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>, // must be a type from the from the calculationParameterTypes list or one of the built-in types
                    <SPAN class="hljs-attr">"column"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>, // if a column is specified, the connector will always receive this column to calculate in  the grid calculation
                    <SPAN class="hljs-attr">"originOfValues"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Mixed"</SPAN>, // Either <SPAN class="hljs-attr">"Values"</SPAN>, <SPAN class="hljs-attr">"Mixed"</SPAN> or <SPAN class="hljs-attr">"Groups"</SPAN>. Mixed parameters are not used for grouping but allow groups to be used in the parameter, which will then be expanded into separate values
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{\"dimension\":\"userId\"}"</SPAN>
                },
                {
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueGroupParameter"</SPAN>,
                    <SPAN class="hljs-attr">"type"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>, //  must be a type from the from the calculationParameterTypes list
                    <SPAN class="hljs-attr">"column"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>, // Must be a column from the merge columns list
                    <SPAN class="hljs-attr">"auxiliaryGroupingColumns"</SPAN>: [ // All columns listed in here will be replaced by the group's name
                        <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>,
                        <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueName"</SPAN>
                    ],
                    <SPAN class="hljs-attr">"originOfValues"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Groups"</SPAN>, // Grouping is performed automatically on the API. The IConnector implementation will not receive these parameters
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>
                }
            ],
            <SPAN class="hljs-attr">"columns"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>,
                    <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue ID."</SPAN>,
                    <SPAN class="hljs-attr">"dataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Text"</SPAN>, // one of the following: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Text"</SPAN>, <SPAN class="hljs-attr">"Numeric"</SPAN>, <SPAN class="hljs-attr">"DateTime"</SPAN>, <SPAN class="hljs-attr">"TimeSpan"</SPAN>
                    <SPAN class="hljs-attr">"isDerived"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
                    <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{\"key\":\"value\"}"</SPAN>, // anything you want here
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"groupAggregationFunction"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Value"</SPAN>, // one of the following: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Value"</SPAN>, <SPAN class="hljs-attr">"Sum"</SPAN>, <SPAN class="hljs-attr">"Count"</SPAN>, <SPAN class="hljs-attr">"Mean"</SPAN>, <SPAN class="hljs-attr">"Min"</SPAN>, <SPAN class="hljs-attr">"Max"</SPAN>
                    <SPAN class="hljs-attr">"storageDataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"NVARCHAR(255)"</SPAN> // SQL column type
                },
                {
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueDerivedColumn"</SPAN>,
                    <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Name of a user."</SPAN>,
                    <SPAN class="hljs-attr">"dataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Text"</SPAN>,
                    <SPAN class="hljs-attr">"isDerived"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // if true, the expression property is required
                    <SPAN class="hljs-attr">"expression"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"SQL EXPRESSION HERE"</SPAN>,
                    <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">""</SPAN>,
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"storageDataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"NVARCHAR(255)"</SPAN>
                }
            ]
        }
        ],
    <SPAN class="hljs-attr">"kpiCalculationFunctions"</SPAN>: [
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"DependentKpi"</SPAN>,
            <SPAN class="hljs-attr">"calculationMode"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Built-In"</SPAN>,
            <SPAN class="hljs-attr">"dataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Numeric"</SPAN>,
            <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"lockParameters"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{}"</SPAN>,
            <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Description of this dependent kpi."</SPAN>,
            <SPAN class="hljs-attr">"dependsOnGridCalculationFunction"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // makes the kpi a dependant on a grid calculation function
            <SPAN class="hljs-attr">"dependsOnGridCalculationFunctionName"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueGrid"</SPAN>, // required if dependsOnGridCalculationFunction is true, name of the source gcf
            <SPAN class="hljs-attr">"dependsOnGridCalculationFunctionColumn"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN>, // required if dependsOnGridCalculationFunction is true, column from the gcf that this calculation depends on
            <SPAN class="hljs-attr">"aggregationFunction"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Sum"</SPAN>, // selected aggregation function that will be used to aggregate all rows that satisfy the conditions specified by the parameters.
            <SPAN class="hljs-attr">"isCumulative"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // if true, the interval generated for this will be set to the current day, otherwise it will be set to realtime
            <SPAN class="hljs-attr">"parameters"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"type"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>,
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter"</SPAN>,
                    <SPAN class="hljs-attr">"originOfValues"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Mixed"</SPAN>,
                    <SPAN class="hljs-attr">"isRowFilter"</SPAN>: <SPAN class="hljs-literal">true</SPAN>, // when set to true, this parameter will be used to filter and aggregate rows on the API
                    <SPAN class="hljs-attr">"dependsOnGridCalculationFunctionParameter"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter"</SPAN>, // required if dependsOnGridCalculationsFunction is true, parameter from gcf that this calculation depends on
                    <SPAN class="hljs-attr">"dependsOnGridCalculationFunctionColumn"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueId"</SPAN> // required if isRowFilter is <SPAN class="hljs-literal">true</SPAN>, column from the gcf that this calculation depends on
                },
                {
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"isRowFilter"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter2"</SPAN>,
                    <SPAN class="hljs-attr">"originOfValues"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Mixed"</SPAN>,
                    <SPAN class="hljs-attr">"type"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>,
                    <SPAN class="hljs-attr">"dependsOnGridCalculationFunctionParameter"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter"</SPAN>
                }
            ]
        },
        {
            <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Kpi"</SPAN>,
            <SPAN class="hljs-attr">"calculationMode"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Built-In"</SPAN>,
            <SPAN class="hljs-attr">"dataType"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Numeric"</SPAN>,
            <SPAN class="hljs-attr">"dependsOnGridCalculationFunction"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
            <SPAN class="hljs-attr">"isCumulative"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"lockParameters"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
            <SPAN class="hljs-attr">"metadata"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"{\"key\":\"value\"}"</SPAN>, // anything you want here
            <SPAN class="hljs-attr">"description"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Description of this kpi."</SPAN>,
            <SPAN class="hljs-attr">"parameters"</SPAN>: [
                {
                    <SPAN class="hljs-attr">"isLocked"</SPAN>: <SPAN class="hljs-literal">true</SPAN>,
                    <SPAN class="hljs-attr">"isRowFilter"</SPAN>: <SPAN class="hljs-literal">false</SPAN>,
                    <SPAN class="hljs-attr">"name"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"QueueParameter"</SPAN>,
                    <SPAN class="hljs-attr">"originOfValues"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Mixed"</SPAN>,
                    <SPAN class="hljs-attr">"type"</SPAN>: <SPAN class="hljs-string" style="color: rgba(var(--palette-accent1-dark,168, 0, 0),1)">"Queue"</SPAN>,
                }
            ]
        }
    ]
}</CODE></PRE>

# Delta manifest
```json
[
    {
        "version": "8.5.1",
        "entities": {
            "gridCalculationFunctions": [
                {
                    "name": "ActivityDuration",
                    "newName": "ActivityDuration811",
                    "entities": {
                        "columns": [
                            {
                                "name": "AvailableDuration",
                                "newName": "AvailableDuration811"
                            }
                        ],
                        "parameters": [
                            {
                                "name": "TeamId",
                                "newName": "TeamId811"
                            }
                        ]
                    }
                },
                {
                    "name": "AgentState",
                    "entities": {
                        "columns": [
                            {
                                "name": "ActivityState",
                                "newName": "ActivityState811"
                            }
                        ]
                    }
                }
            ],
            "kpiCalculationFunctions": [
                {
                    "name": "Agent - Current State",
                    "newName": "Agent - Current State811",
                    "entities": {
                        "parameters": [
                            {
                                "name": "AgentId",
                                "newName": "AgentId811"
                            }
                        ]
                    }
                },
                {
                    "name": "Agent - Total Available Duration",
                    "newName": "Agent - Total Available Duration811"
                }
            ]
        }
    }
]
```