sap.ui.define([
	"sap/ui/core/library"
], function(coreLibrary) {
	"use strict";

	const {ValueState} = coreLibrary;

	const Formatter = {
		statusState(sValue) {
			try {
				if (sValue === "Active") {
					return ValueState.Success;
				} else if(sValue ==="Inactive"){
					return ValueState.Error;
				}
			} catch (err) {
				return ValueState.None;
			}
		}
	};

	return Formatter;
});
