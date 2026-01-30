### Prerequisities
Java 8

### Apache JMeter
https://jmeter.apache.org/usermanual/get-started.html

https://jmeter.apache.org/usermanual/get-started.html

### Start GUI
```
bin\jmeter.bat
```

### Start non-GUI tests
Note: log.jtl not exists
```
bin\jmeter.bat -n -t Tests\NiceCXOne.jmx  -l log.jtl -e
```

### Stop tests
```
bin\shutdown.cmd
```

### Generate report from test logs
Note: `Output` dir not exists or empty
```
bin\jmeter.bat -g log.jtl -o Output
```