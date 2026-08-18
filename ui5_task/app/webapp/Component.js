sap.ui.define(["sap/ui/core/UIComponent", "sap/ui/core/mvc/XMLView", "sap/ui/model/json/JSONModel", "sap/ui/model/resource/ResourceModel"], function (UIComponent, XMLView, JSONModel, ResourceModel) {
	"use strict";

	const Component = UIComponent.extend("ui5.walkthrough.Component", {
		metadata: {
			"interfaces": ["sap.ui.core.IAsyncContentCreation"],
			"manifest": "json"
		},
		init() {
			// call the init function of the parent
			UIComponent.prototype.init.call(this);
			// set data model
			const data = {
				recipient: {
					name: "World"
				}
			};
			const dataModel = new JSONModel(data);
			this.setModel(dataModel);

	
		}
	});
	;
	return Component;
});
