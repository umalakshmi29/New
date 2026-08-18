sap.ui.define(["sap/ui/core/UIComponent","sap/ui/core/mvc/Controller","sap/m/MessageToast"], (UIComponent, Controller, MessageToast) => {
  "use strict";

  return Controller.extend("re.login.controller.FrontPage", {
      onInit() {
      },
      onLogin(){
        const msg="Login Successfull";
        MessageToast.show(msg)
      },
      onSignUp(){
        const router= UIComponent.getRouterFor(this);
        router.navTo("loginPage");
      }
  });
});