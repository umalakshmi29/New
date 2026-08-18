sap.ui.define([
    "sap/ui/core/mvc/Controller","sap/ui/core/UIComponent", "sap/m/MessageToast"
], (Controller, UIComponent, MessageToast) => {
    "use strict";

    return Controller.extend("re.login.controller.View", {
        onInit() {
        },
        onNavBack(){
            this.getOwnerComponent().getRouter().navTo("frontPage");
        },
        onSave(){
            const msg="New Customer ID has been created";
            MessageToast.show(msg);
        }
    });
});