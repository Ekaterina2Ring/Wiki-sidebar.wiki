### Nice CXone Test Scenario
1. Create GCF:

| № | Grid name           | Parameters    |
|---|---------------------|---------------|
| 1 | Agent State + User Attribute | Skills |
| 1 | Agent State + User Attribute | Teams |
| 2 | Agent Statistics + User Attribute | Skills |
| 2 | Agent Statistics + User Attribute | Teams |
| 3 | Skill Statistics + Skill Attributes | Skills        |
| 4 | Skill Statistics RT | Skills        |

2. Create KCF:

| № | Kpi name                                | Parameters           |
|---|-----------------------------------------|----------------------|
| 1 | Agent State - In State                  | Agent States, Skills |
| 2 | Agent Statistics - Unavailable Time     | Skills, Teams        |
| 3 | Skill Statistics - Total Contact Time   | Skills               |
| 4 | Skill Statistics RT - Agents Logged In  | -                    |
| 5 | Skill Statistics RT - Agents Working    | Skills               |
| 6 | Skill Statistics RT - Skill Queue Count | Skills               |
  