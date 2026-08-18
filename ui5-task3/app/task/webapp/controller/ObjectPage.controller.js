sap.ui.define([
    "sap/ui/core/mvc/Controller", "sap/ui/core/UIComponent", "sap/m/MessageToast"
], (Controller, UIComponent, MessageToast) => {
    "use strict";
    return Controller.extend("task.controller.ObjectPage", {
        onInit: function () {
            const router = UIComponent.getRouterFor(this);
            router.getRoute("ObjectPage").attachPatternMatched(this.onObjectMatched, this);
        },
        onNavBack() {
            this.getOwnerComponent().getRouter().navTo("frontPage");
        },
        onObjectMatched(oEvent) {

    const sID = window.decodeURIComponent(
        oEvent.getParameter("arguments").ID
    );

    const sPath = "/" + sID;

    console.log("ObjectPage path:", sPath);

    this.getView().bindElement({
        path: sPath,
        events: {
            change: () => {
                const oContext = this.getView().getBindingContext();

                console.log("ObjectPage context:", oContext);
                console.log("ObjectPage data:", oContext?.getObject());
            }
        }
    });
},
        // onObjectMatched(event) {
        //     this.getView().bindElement({
        //         path: "/" + window.decodeURIComponent(event.getParameter("arguments").ID)
        //     });
        //     const spath = "/" + window.decodeURIComponent(event.getParameter("arguments").ID);
        //     console.log("Sample : ", spath);
        //     // console.log("Route ID:", sID);
        //     console.log("View context:", this.getView().getBindingContext());
        //     console.log("View path:", this.getView().getBindingContext()?.getPath());

        // },
        // onEdit: function () {

        //     //Clone the data
        //     this._oSupplier = Object.assign({}, this.getView().getModel().getData().SupplierCollection[0]);
        //     this._toggleButtonsAndView(true);

        // },
        onEdit() {

            this.byId("nameInput").setEditable(true);
            this.byId("emailInput").setEditable(true);
            this.byId("addressInput").setEditable(true);
            this.byId("cityInput").setEditable(true);
            this.byId("phoneInput").setEditable(true);
            this.byId("paymentInput").setEditable(true);
            this.byId("registerInput").setEditable(true);
            this.byId("currencyInput").setEditable(true);
            this.byId("statusInput").setEditable(true);
            this.byId("ratingInput").setEditable(true);
            this.byId("edit").setVisible(false);
        },
        onSave() {
            const oModel = this.getView().getModel();
            oModel.submitBatch("$auto").then(() => {

                MessageToast.show(
                    "Vendor updated successfully"
                );

                this.byId("nameInput").setEditable(false);
                this.byId("emailInput").setEditable(false);

                this.byId("addressInput").setEditable(false);
                this.byId("cityInput").setEditable(false);
                this.byId("phoneInput").setEditable(false);
                this.byId("paymentInput").setEditable(false);

                this.byId("registerInput").setEditable(false);

                this.byId("currencyInput").setEditable(false);
                this.byId("statusInput").setEditable(false);
                this.byId("ratingInput").setEditable(false);

                this.byId("edit").setVisible(true);

            }).catch((oError) => {

                MessageToast.show(
                    "Failed to update vendor"
                );

                console.error(oError);
            });
        }
    });
});