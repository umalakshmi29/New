sap.ui.define(["sap/ui/core/mvc/Controller", "sap/ui/core/UIComponent", "sap/m/MessageToast", "sap/m/MessageBox"], (Controller, UIComponent, MessageToast, MessageBox) => {
    "use strict";
    return Controller.extend("vm.vehicle.controller.View", {
        onInit: function () {
            const router = UIComponent.getRouterFor(this);
            router.getRoute("ObjectPage").attachPatternMatched(this.onObjectMatched, this);
        },
        onNavBack() {
            this.getOwnerComponent().getRouter().navTo("viewPage");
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
        onEdit: function(){
            this.byId("InputVehicleNo").setEditable(true);
            this.byId("InputBrand").setEditable(true);
            this.byId("InputState").setEditable(true);
            this.byId("InputYear").setEditable(true);
            this.byId("InputMileage").setEditable(true)
            this.byId("InputStatus").setEditable(true)
            this.byId("InputPrice").setEditable(true);
            this.byId("InputNewPrice").setEditable(true);
            this.byId("InputRegister").setEditable(true);
            this.byId("InputTax").setEditable(true);
        },
         onSave() {
            const oModel = this.getView().getModel();
            // const oContext = this.getView().getBindingContext();
            oModel.submitBatch("$auto").then(() => {
                MessageToast.show(
                    "Vehicle updated successfully"
                );

                this.byId("InputVehicleNo").setEditable(false);
                this.byId("InputBrand").setEditable(false);
                this.byId("InputState").setEditable(false);
                this.byId("InputMileage").setEditable(false);
                this.byId("InputYear").setEditable(false);
                this.byId("InputStatus").setEditable(false);
                this.byId("InputPrice").setEditable(false);
                this.byId("InputNewPrice").setEditable(false);
                this.byId("InputRegister").setEditable(false);
                this.byId("InputTax").setEditable(false);
                this.byId("edit").setVisible(true);

            }).catch((oError) => {

                // MessageToast.show(
                //     "Failed to update vehicle"
                // );
                console.error(oError);
            });
        },
        onDelete(){
         MessageBox.confirm("Are you sure you want to delete this vehicle?",{
            onClose: (oAction) => {
                if (oAction === MessageBox.Action.OK) {
                    const oContext =
                        this.getView().getBindingContext();
                    if (!oContext) {
                        MessageToast.show(
                            "Vehicle context not found"
                        );
                        return;
                    }
                    oContext.delete("$auto")
                        .then(() => {
                            MessageToast.show(
                                "Vehicle deleted successfully"
                            );
                            // Navigate back to vehicle list
                            this.onNavBack();
                        })
                        .catch((oError) => {
                            console.error(
                                "Delete failed:",
                                oError
                            );
                            MessageToast.show(
                                "Failed to delete vehicle"
                            );
                        });
                }
            }
        }
    );
        }
    });
});