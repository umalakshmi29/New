// sap.ui.define(["sap/m/MessageToast", "sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/ui/model/resource/ResourceModel"], function (MessageToast, Controller, JSONModel, ResourceModel) {
//   "use strict";

//   const AppController = Controller.extend("ui5.walkthrough.controller.App", {
//     onInit() {
//       const data = {
//         recipient: {
//           name: "World"
//         }
//       };
//       const dataModel = new JSONModel(data);
//       this.getView()?.setModel(dataModel);

//       const i18nModel = new ResourceModel({
//         bundleName: "ui5.tutorial.walkthrough.i18n.i18n"
//       });
//       this.getView()?.setModel(i18nModel, "i18n");
//     },
//    onShowHello() {
// 			// read msg from i18n model
//       const resourceBundle = this.getView()?.getModel("i18n")?.getResourceBundle();
// 			const recipient = this.getView()?.getModel()?.getProperty("/recipient/name");
// 			const msg = resourceBundle.getText("helloMsg", [recipient]);
// 			// show message
// 			MessageToast.show(msg);
// 		}
//   });
//   ;
//   return AppController;
// });

sap.ui.define(["sap/m/MessageToast", "sap/ui/core/mvc/Controller"], function (MessageToast, Controller) {
	"use strict";

	/**
	 * @name ui5.walkthrough.controller.App
	 */
	const AppController = Controller.extend("ui5.walkthrough.controller.App",{
		onShowHello() {
			const resourceBundle = this.getView()?.getModel("i18n")?.getResourceBundle();
			const recipient = this.getView()?.getModel()?.getProperty("/recipient/name");
			const msg = resourceBundle.getText("helloMsg", [recipient]);
			MessageToast.show(msg);
		}
	});
	;
	return AppController;
});
