Prior to ServiceNow v8.3.2, the [dbo].[Task] table (used to calculate TaskList grid) contained column [minutes_to_resolved], which was populated by a procedure specifically made for one customer. This column was then used to calculate values for DueTime grid column in the TaskList grid.

Original query to calculate [minutes_to_resolved]:

```sql
UPDATE
    [dbo].[Task]
SET
    [minutes_to_resolved] =
    (
        CASE WHEN
            [sys_class_mark] IN ('MON', 'CALL', 'OEM', 'Tidal')
            AND
            [priority] IN (1,2,3)
        THEN
            20
        ELSE
            CASE WHEN
                [sys_class_mark] <> 'IRQ'
            THEN
                45
            ELSE
                CASE WHEN
                    [company_name] NOT IN ('Shiseido Americas Corporation', 'Argo Group US', 'Western Alliance Bank')
                THEN
                (
                    CASE WHEN
                        [priority] = 4
                    THEN
                        45
                    ELSE
                        CASE WHEN
                            [priority] = 3
                        THEN
                            30
                        ELSE
                            CASE WHEN
                                [priority] IN (1, 2)
                            THEN
                                20
                            ELSE
                                45
                            END
                        END
                    END
                )
                ELSE
                (
                    CASE WHEN
                        [priority] = 4
                    THEN
                        30
                    ELSE
                        CASE WHEN
                            [priority] = 3
                        THEN
                            20
                        ELSE
                            CASE WHEN
                                [priority] IN (1, 2)
                            THEN
                                10
                            ELSE
                                30
                            END
                        END
                    END
                )
                END
            END
        END
    )
```

ServiceNow v8.3.2 no longer has a database, which means this would have to be hard-coded, but since no customer specific code should be, it is needed to create a derived column on the Task List (previously known as TaskList) grid should a customer have a need for such column. The current Due Time column is now taken directly from ServiceNow field due_time.

Note: Because [sys_class_mark] was just a simple translation column between between [sys_class_name] and a custom string taken from [dbo].[TaskTable] in the connector database, it is needed to replace the shorthands for actual table names.

Modified Query:
```
IIF ({{Table}} IN ('MON', 'CALL', 'OEM', 'Tidal') AND {{Priority Id}} IN (1, 2, 3),
    DATEADD(MINUTE, 20, {{Last Touch}},
    IIF({{Table}} <> 'IRQ',
        DATEADD(MINUTE, 45, {{Last Touch}},
        IIF({{Company}} NOT IN ('Shiseido Americas Corporation', 'Argo Group US', 'Western Alliance Bank'),
            IIF ({{Priority Id}} IN (1, 2),
                DATEADD(MINUTE, 20, {{Last Touch}},
                IIF({{Priority Id}} = 3,
                    DATEADD(MINUTE, 30, {{Last Touch}},
                    DATEADD(MINUTE, 45, {{Last Touch}}
                )
            ),
            IIF ({{Priority Id}} IN (1, 2),
                DATEADD(MINUTE, 10, {{Last Touch}},
                IIF({{Priority Id}} = 3,
                    DATEADD(MINUTE, 20, {{Last Touch}},
                    DATEADD(MINUTE, 30, {{Last Touch}}
                )
            )
        )
    )
)
```
Note: This is the same query as the original, but uses IIF instead of CASE and directly calculates the old DueTime. If you just require to calculate the old [minutes_to_resolved], replace all 'DATEADD(MINUTE, X, {{Last Touch}})' with just X, where X is the number in the expression.

Modified Query (single line):
```
IIF ({{Table}} IN ('MON', 'CALL', 'OEM', 'Tidal') AND {{Priority Id}} IN (1, 2, 3), DATEADD(MINUTE, 20, {{Last Touch}}), IIF({{Table}} <> 'IRQ', DATEADD(MINUTE, 45, {{Last Touch}}), IIF({{Company}} NOT IN ('Shiseido Americas Corporation', 'Argo Group US', 'Western Alliance Bank'), IIF ({{Priority Id}} IN (1, 2), DATEADD(MINUTE, 20, {{Last Touch}}), IIF({{Priority Id}} = 3, DATEADD(MINUTE, 30, {{Last Touch}}), DATEADD(MINUTE, 45, {{Last Touch}}))), IIF ({{Priority Id}} IN (1, 2), DATEADD(MINUTE, 10, {{Last Touch}}), IIF({{Priority Id}} = 3, DATEADD(MINUTE, 20, {{Last Touch}}), DATEADD(MINUTE, 30, {{Last Touch}}))))))
```

Example:
[[/.attachments/image-4a7bc5f9-5b52-4ca0-8711-8b03e0287254.png|image.png]]

**UPDATE:**
The customer this was made for was upgraded to DW 8.5.0. In their 6.2 version, they have expanded the SP to the following state:

```sql
    --Minutes due before IOC acknowledges a ticket
    UPDATE  [dbo].[Task] SET minutes_to_resolved = 
        --Standard for MON, CALL, OEM, Tidal tickets with priority 1,2,3 = 20 minutes
        (CASE WHEN sys_class_mark IN ('MON', 'CALL', 'OEM', 'Tidal') AND [priority] IN (1,2,3) THEN 

                    --If Route One, these tickets are due in 15 minutes
                    (CASE WHEN company_name = 'Route One Inc' THEN 15 ELSE 20 END)
                    
        --Standard for IRQs = 45 minutes
        ELSE CASE WHEN sys_class_mark = 'IRQ' THEN 

                    --If IRQ for SHS, Argo, or WAB:
                        --Priority 4 tickets are due in 30 minutes
                        --Priority 3 tickets are due in 20 minutes
                        --Priority 1,2 tickets are due in 10 minutes
                    (CASE WHEN company_name IN ('Shiseido Americas Corporation', 'Argo Group US', 'Western Alliance Bank') THEN 
                            (CASE WHEN [priority] = 4 THEN 30 
                                ELSE CASE WHEN [priority] = 3 THEN 20 
                                ELSE CASE WHEN [priority] IN (1, 2) THEN 10 
                                ELSE 45 END END END) 

                    --If IRQ for Route One:
                        --Priority 4 tickets are due in 45 minutes
                        --Priority 3 tickets are due in 30 minutes
                        --Priority 1,2 tickets are due in 15 minutes
                    ELSE CASE WHEN company_name = 'Route One Inc' THEN 
                            (CASE WHEN [priority] = 4 THEN 45 
                                ELSE CASE WHEN [priority] = 3 THEN 30 
                                ELSE CASE WHEN [priority] IN (1, 2) THEN 15 
                                ELSE 45 END END END) 


                    --If IRQ for Cubic:
                        --Priority 4 tickets are due in 45 minutes
                        --Priority 3 tickets are due in 45 minutes
                        --Priority 2 tickets are due in 30 minutes
                        --Priority 1 tickets are due in 15 minutes
                    ELSE CASE WHEN company_name = 'Cubic Corporation' THEN 
                            (CASE WHEN [priority] = 1 THEN 10
                                ELSE CASE WHEN [priority] = 2 THEN 25
                                ELSE 45 END END)


                    --If IRQ for Hudson Advisors:
                        --Priority 4 tickets are due in 60 minutes
                        --Priority 3 tickets are due in 30 minutes
                        --Priority 2 tickets are due in 5 minutes
                        --Priority 1 tickets are due in 5 minutes
                    ELSE CASE WHEN company_name = 'NTT America - Hudson Advisors' THEN 
                            (CASE WHEN [priority] = 1 THEN 5 
                                ELSE CASE WHEN [priority] = 2 THEN 5 
                                ELSE CASE WHEN [priority] = 3 THEN 30
                                ELSE 60 END END END)

                    --Standard for IRQs = 45 minutes
                    ELSE 45 END END END END)


        --IF SRQ (or any other ticket):
        ELSE CASE WHEN company_name = 'Cubic Corporation' THEN
                --If SRQ for Cubic:
                --Priority 4 tickets are due in 45 minutes
                --Priority 3 tickets are due in 30 minutes
                --Priority 1,2 tickets are due in 20 minutes
				(CASE WHEN sys_class_mark = 'SRQ' THEN 
					(CASE WHEN [priority] = 1 THEN 10
						ELSE CASE WHEN [priority] = 2 THEN 25
						ELSE 45 END END) 
                ELSE (CASE WHEN [priority] = 1 THEN 15 
                    ELSE CASE WHEN [priority] = 2 THEN 30 
                    ELSE 45 END END) END)


                    
        --If SRQ for Hudson Advisors:
            --Priority 4 tickets are due in 60 minutes
            --Priority 3 tickets are due in 30 minutes
            --Priority 2 tickets are due in 5 minutes
            --Priority 1 tickets are due in 5 minutes
        ELSE CASE WHEN company_name = 'NTT America - Hudson Advisors' THEN
                (CASE WHEN [priority] = 1 THEN 5 
                    ELSE CASE WHEN [priority] = 2 THEN 5 
                    ELSE CASE WHEN [priority] = 3 THEN 30
                    ELSE 60 END END END)
            ELSE 

                --Priority 4 tickets are due in 45 minutes
                --Priority 3 tickets are due in 30 minutes
                --Priority 1,2 tickets are due in 20 minutes
                (CASE WHEN [priority] = 3 THEN 30 
                    ELSE CASE WHEN [priority] IN (1, 2) THEN 20 
                    ELSE 45 END END) 
        END END END END)
END
```
To provide the desired value (which should display the number of minutes left before their SLA period expires), the Derived Column needs to be made with the Data Type Numeric and the following Expression:
```
CASE 
WHEN ({{Ticket Number}} LIKE 'MON%' OR {{Ticket Number}} LIKE 'CALL%' OR {{Ticket Number}} LIKE 'OEM%' OR {{Ticket Number}} LIKE 'Tidal%')
			AND {{Priority Id}} IN (1, 2, 3)
			THEN (
					CASE 
						WHEN {{Company}} = 'Route One Inc'
							THEN ({{Last Touch}} + (15 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
						ELSE ({{Last Touch}} + (20 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
						END
					)
		ELSE CASE 
				WHEN {{Ticket Number}} LIKE 'IRQ%'
					THEN (
							CASE 
								WHEN {{Company}} IN ('Shiseido Americas Corporation', 'Argo Group US', 'Western Alliance Bank')
									THEN (
											CASE 
												WHEN {{Priority Id}} = 4
													THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
												ELSE CASE 
														WHEN {{Priority Id}} = 3
															THEN ({{Last Touch}} + (20 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
														ELSE CASE 
																WHEN {{Priority Id}} IN (1, 2)
																	THEN ({{Last Touch}} + (10 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																END
														END
												END
											)
								ELSE CASE 
										WHEN {{Company}} = 'Route One Inc'
											THEN (
													CASE 
														WHEN {{Priority Id}} = 4
															THEN ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
														ELSE CASE 
																WHEN {{Priority Id}} = 3
																	THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																ELSE CASE 
																		WHEN {{Priority Id}} IN (1, 2)
																			THEN ({{Last Touch}} + (15 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																		ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																		END
																END
														END
													)
										ELSE CASE 
												WHEN {{Company}} = 'Cubic Corporation'
													THEN (
															CASE 
																WHEN {{Priority Id}} = 1
																	THEN ({{Last Touch}} + (10 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																ELSE CASE 
																		WHEN {{Priority Id}} = 2
																			THEN ({{Last Touch}} + (25 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																		ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																		END
																END
															)
												ELSE CASE 
														WHEN {{Company}} = 'NTT America - Hudson Advisors'
															THEN (
																	CASE 
																		WHEN {{Priority Id}} = 1
																			THEN ({{Last Touch}} + (5 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																		ELSE CASE 
																				WHEN {{Priority Id}} = 2
																					THEN ({{Last Touch}} + (5 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																				ELSE CASE 
																						WHEN {{Priority Id}} = 3
																							THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																						ELSE 60
																						END
																				END
																		END
																	)
														ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
														END
												END
										END
								END
							)
				ELSE CASE 
						WHEN {{Company}} = 'Cubic Corporation'
							THEN (
									CASE 
										WHEN {{Ticket Number}} LIKE 'SRQ%'
											THEN (
													CASE 
														WHEN {{Priority Id}} = 1
															THEN ({{Last Touch}} + (10 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
														ELSE CASE 
																WHEN {{Priority Id}} = 2
																	THEN ({{Last Touch}} + (25 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																END
														END
													)
										ELSE (
												CASE 
													WHEN {{Priority Id}} = 1
														THEN ({{Last Touch}} + (15 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
													ELSE CASE 
															WHEN {{Priority Id}} = 2
																THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
															ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
															END
													END
												)
										END
									)
						ELSE CASE 
								WHEN {{Company}} = 'NTT America - Hudson Advisors'
									THEN (
											CASE 
												WHEN {{Priority Id}} = 1
													THEN ({{Last Touch}} + (5 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
												ELSE CASE 
														WHEN {{Priority Id}} = 2
															THEN ({{Last Touch}} + (5 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
														ELSE CASE 
																WHEN {{Priority Id}} = 3
																	THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
																ELSE 60
																END
														END
												END
											)
								ELSE (
										CASE 
											WHEN {{Priority Id}} = 3
												THEN ({{Last Touch}} + (30 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
											ELSE CASE 
													WHEN {{Priority Id}} IN (1, 2)
														THEN ({{Last Touch}} + (20 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
													ELSE ({{Last Touch}} + (45 * 60 * 1000) - DATEDIFF_BIG(MILLISECOND, '1970', GETUTCDATE()) ) / 60000
													END
											END
										)
								END
						END
				END
		END 
```