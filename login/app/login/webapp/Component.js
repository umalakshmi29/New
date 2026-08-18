sap.ui.define([
    "sap/ui/core/UIComponent",
    "re/login/model/models"
], (UIComponent, models) => {
    "use strict";

    return UIComponent.extend("re.login.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {

            console.log("before component loaded");
            
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            
        }
    });
});