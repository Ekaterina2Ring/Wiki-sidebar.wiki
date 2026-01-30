# Custom Workflow

Jak si zprovoznit workflow jen pro sebe a neprudit tím celý tým.

1. Ujisti se, že máš na uccx125.2ring.cz svůj tým a jsi jeho členem, případně vytvoř a přidej se tam
2. Jdi do finesse administrace (https://uccx125.2ring.cz:8445/cfadmin/container/?locale=en_US#teamassignment)
3. Do Team Resources -> vyber svůj team -> povol **Override System Default**
4. Zkopíruj si kód níže do nějakého editoru
5. Vyhledej `michaelm` a nahraď na všech místech čím chceš (všude stejným!)
6. Nakopíruj ke svému teamu místo původního layoutu
7. Ulož
8. Otevři si v RDP `192.168.254.53` -> \administrator heslo jako obvykle ;-)
9. Jdi do složky `C:\inetpub\wwwroot\POGA\lbc\Configuration\Custom\`
10. Vytvoř si zde složku s názvem co jsi vložil v kroku 5
11. Do vytvořené složky nakopíruj obsah `C:\inetpub\wwwroot\POGA\lbc\Configuration\Custom\michaelm`
12. Přihlaš se do Finesse svými údaji
13. Pokud se ti načtou Gadgety a v debug consoli uvidíš Dynamics `Dynamics workflow - initialized` je hotovo

### Bonus
A aby nebylo potřeba chodit pokaždé na server přes RDP a kopírovat tam své výtvory v typescriptu, tak je tam zprovozněný filesharing.

1. Jdi přes explorer/VS Code/libovolný file manager sem `\\192.168.254.53\c$` a přihlaš se jako admin
2. Do tvou vytvořené složky `C:\inetpub\wwwroot\POGA\lbc\Configuration\Custom\TVOJE_SLOZKA\Typescript` nakopíruj své super kódy v TS
3. Pak v této složce v cmd pusť příkaz `TSC` -> nejlepší je si tu složku otevřít ve VS Code a pak v terminálu to tam sázet :-)

```xml
<finesseLayout xmlns="http://www.cisco.com/vtg/finesse">
    <version>1250.03</version>
    <configs>
        <!-- The Title for the application which can be customized. -->
        <config key="title" value="Cisco Finesse"/>
        <!-- The following entries are examples of changing defaults for desktop properties.
        To change any property, uncomment the respective line and set the appropriate value.
        For more details on the properties that can be customized, refer to the Cisco Finesse Administration Guide.
        Note: The customized properties can only be set in the configs section and are not role-specific. -->
        <!-- <config key="enableDragDropAndResizeGadget" value="false"/> -->
        <!-- <config key="wrapUpCountDown" value="true"/> -->
        <!-- <config key="desktopChatAttachmentEnabled" value="true"/> -->
        <!-- <config key="enableShortCutKeys" value="true"/> -->
        <!-- The logo file for the application -->
        <!-- For detailed instructions on using custom icons for logos and tabs,
        please refer to the section "Customize Title and Logo in the Header"
        in the Finesse Administration Guide. -->
        <!-- <config key="logo" value="/3rdpartygadget/files/cisco_finext_logo.png"/> -->
    </configs>
    <header>
        <!--  Please ensure that at least one gadget/component is present within every headercolumn tag -->
        <leftAlignedColumns>
            <headercolumn width="300px">
                <component id="cd-logo">
                    <url>/desktop/scripts/js/logo.js</url>
                </component>
            </headercolumn>
            <!--<headercolumn width="230px">
                <component id="agent-voice-state">
                    <url>/desktop/scripts/js/agentvoicestate.component.js</url>
                </component>
            </headercolumn>
            <headercolumn width="251px">
                <component id="nonvoice-state-menu">
                    <url>/desktop/scripts/js/nonvoice-state-menu.component.js</url>
                </component>
            </headercolumn> -->
			 <headercolumn width="230px">
                <gadget>https://freya.2ring.cz/poga/lbc/Clients/StateControl/gadget.xml?stateGroup=voice</gadget>
            </headercolumn>
			<headercolumn width="230px">
				<gadget>https://freya.2ring.cz/poga/lbc/Clients/StateControl/gadget.xml?stateGroup=ccxChatMail</gadget>
			</headercolumn>

        </leftAlignedColumns>
        <rightAlignedColumns>
		<headercolumn width="50px">
				<gadget>https://freya.2ring.cz/poga/lbc/Clients/Broadcast/gadget.xml</gadget>
            </headercolumn>
        	<headercolumn width="50px">
                <component id="broadcastmessagepopover">
                    <url>/desktop/scripts/js/teammessage.component.js</url>
                </component>
            </headercolumn>
	        <headercolumn width="50px">
                <component id="chat">
                    <url>/desktop/scripts/js/chat.component.js</url>
                </component>
            </headercolumn>
            <headercolumn width="50px">
                <component id="make-new-call-component">
                    <url>/desktop/scripts/js/makenewcall.component.js</url>
                </component>
            </headercolumn>
            <headercolumn width="72px">
                <component id="identity-component">
                    <url>/desktop/scripts/js/identity-component.js</url>
                </component>
            </headercolumn>
        </rightAlignedColumns>
    </header>
    <layout>
        <role>Agent</role>
        <page>
            <!--<gadget>/desktop/scripts/js/callcontrol.js</gadget>-->
			<gadget>https://freya.2ring.cz/poga/lbc/Clients/Ticker/gadget.xml?configPath=michaelm/ticker.json</gadget>
			<gadget>https://freya.2ring.cz/poga/lbc/Clients/Toolbar/gadget.xml?configPath=michaelm/toolbar.json</gadget>
        </page>
        <tabs>
		 <tab>
                <id>dialog</id>
                <icon>home</icon>
                <label>2Ring Dialog</label>
                <columns>
                    <column>
                        <gadgets>
                            <gadget>https://freya.2ring.cz/poga/lbc/Clients/Dialog/gadget.xml?configPath=michaelm/dialog.json&workflowPath=michaelm/workflow.js&workflowAppPath=michaelm/Typescript/workflowApp.js</gadget>
                        </gadgets>
                    </column>
                </columns>
            </tab>
            <tab>
                <id>home</id>
                <icon>team-data</icon>
                <label>2Ring Team</label>
                <columns>
                    <column>
                        <gadgets>
                            <gadget>https://freya.2ring.cz/poga/lbc/Clients/Team/gadget.xml?configPath=michaelm/team.json</gadget>
                        </gadgets>
                    </column>
                </columns>
            </tab>
        </tabs>
    </layout>
    <layout>
        <role>Supervisor</role>
        <page>
            <!--<gadget>/desktop/scripts/js/callcontrol.js</gadget>-->
			<gadget>https://freya.2ring.cz/poga/lbc/Clients/Ticker/gadget.xml?configPath=michaelm/ticker.json</gadget>
			<gadget>https://freya.2ring.cz/poga/lbc/Clients/Toolbar/gadget.xml?configPath=michaelm/toolbar.json</gadget>
        </page>
        <tabs>
		 <tab>
                <id>dialog</id>
                <icon>home</icon>
                <label>2Ring Dialog</label>
                <columns>
                    <column>
                        <gadgets>
                            <gadget>https://freya.2ring.cz/poga/lbc/Clients/Dialog/gadget.xml?configPath=michaelm/dialog.json&workflowPath=michaelm/workflow.js&workflowAppPath=michaelm/Typescript/workflowApp.js</gadget>
                        </gadgets>
                    </column>
                </columns>
            </tab>
            <tab>
                <id>home</id>
                <icon>team-data</icon>
                <label>2Ring Team</label>
                <columns>
                    <column>
                        <gadgets>
                            <gadget>https://freya.2ring.cz/poga/lbc/Clients/Team/gadget.xml?configPath=michaelm/team.json</gadget>
                        </gadgets>
                    </column>
                </columns>
            </tab>
        </tabs>
    </layout>
</finesseLayout>
```
