sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
	"use strict";

	const HelloPanel = Controller.extend("task.controller.form", {
		async onDetails() {
			this.dialog ??= await this.loadFragment({
				name: "task.view.form"
			});
			this.dialog.open();
		},
        onCloseDialog() {
			this.dialog?.close();
			// this.byId("helloDialog")?.close();
		}
	});
	;
	return HelloPanel;
});

