# DW 8.5.2 a novejsi
Potrebujete si ale kvoli 852 nainstalovat mod security aplikaciu
install it from: https://github.com/SpiderLabs/ModSecurity/releases/download/v2.9.5/ModSecurityIIS_2.9.5-64b.msi 
update file C:\Program Files\ModSecurity IIS\modsecurity_iis.conf so that it cotntains only these lines:
SecRuleEngine Off
SecStatusEngine Off