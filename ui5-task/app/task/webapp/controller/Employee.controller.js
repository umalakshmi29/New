sap.ui.define(["sap/ui/core/mvc/Controller", "sap/ui/core/UIComponent", "sap/m/MessageBox", "sap/m/MessageToast", "sap/ui/core/syncStyleClass"], (Controller, UIComponent, MessageBox, MessageToast, syncStyleClass) => {
    "use strict";
    return Controller.extend("elw.task.controller.Employee", {
        onInit() {
            const router = UIComponent.getRouterFor(this);
            router.getRoute("employee").attachPatternMatched(this.onObjectMatched, this);
        },
        onNavBack() {
            this.getOwnerComponent().getRouter().navTo("HomePage");
        },

        onObjectMatched(event) {
            this.getView().bindElement({
                path: "/" + window.decodeURIComponent(event.getParameter("arguments").empPath),
                model: "employee"
            })
            //     const sEmpPath =
            //     window.decodeURIComponent(
            //         oEvent.getParameter("arguments").empPath
            //     );

            // this.getView().bindElement({
            //     path: "/" + sEmpPath,
            //     model: "employee"
            // });
        },
        onConfirmationMessageBoxPress(oEvent) {
            const oApproveButton = oEvent.getSource();
            MessageBox.confirm(
                "Are you sure you want to approve this request?",
                {
                    title: "Confirm Approval",
                    onClose: (oAction) => {
                        if (oAction !== MessageBox.Action.OK) {
                            return;
                        }
                        // Start loading on Approve button
                        oApproveButton.setBusy(true);
                        const oContext =
                            oApproveButton.getBindingContext("employee");
                        if (!oContext) {
                            oApproveButton.setBusy(false);
                            MessageToast.show("Employee data not found");
                            return;
                        }
                        const sPath = oContext.getPath();
                        const oModel =
                            this.getView().getModel("employee");
                        // Update status
                        oModel.setProperty(
                            sPath + "/leave/Status",
                            "Approved"
                        );
                        // Simulate backend processing
                        setTimeout(() => {
                            oApproveButton.setBusy(false);
                            MessageToast.show(
                                "Leave request approved successfully"
                            );
                        }, 1500);
                    }
                }
            );
        },
        onRejectMessageBoxPress(oEvent) {
            const oRejectButton = oEvent.getSource();
            MessageBox.confirm(
                "Are you sure you want to reject this request?",
                {
                    title: "Confirm Rejection",
                    onClose: (oAction) => {
                        if (oAction !== MessageBox.Action.OK) {
                            return;
                        }
                        const oContext =
                            oRejectButton.getBindingContext("employee");

                        if (!oContext) {
                            MessageToast.show("Employee data not found");
                            return;
                        }
                        const sPath = oContext.getPath();
                        const oModel =
                            this.getView().getModel("employee");
                        oModel.setProperty(
                            sPath + "/leave/Status",
                            "Rejected"
                        );
                        MessageToast.show(
                            "Leave request rejected."
                        );
                    }
                }
            );
        },

        // onConfirmationMessageBoxPress(oEvent){
        //    MessageBox.confirm("Are you sure you want to approve this request?",{
        //   onClose: (oAction) => {
        //     if (oAction === MessageBox.Action.OK) {
        //     const oContext = oEvent.getSource().getBindingContext("employee");
        //     const sPath = oContext.getPath();
        //     const oModel=this.getView().getModel("employee");
        //     oModel.setProperty(sPath + "/leave/Status","Approved");
        //    }
        // }
        // });
        // },
        // onRejectMessageBoxPress(oEvent){
        //    MessageBox.confirm("Are you sure you want to reject this request?" ,{
        //     onClose: (oAction)=>{
        //         if(oAction === MessageBox.Action.OK){
        //             const oContext = oEvent.getSource().getBindingContext("employee");
        //             const sPath= oContext.getPath();
        //             const oModel=this.getView().getModel("employee");
        //             oModel.setProperty(sPath +"/leave/Status", "Rejected");
        //         }
        //     }
        //    })
        // },
        onOpenDialog: function () {
            // load BusyDialog fragment asynchronously
            if (!this._pBusyDialog) {
                this._pBusyDialog = Fragment.load({
                    name: "sap.m.sample.BusyDialog.BusyDialog",
                    controller: this
                }).then(function (oBusyDialog) {
                    this.getView().addDependent(oBusyDialog);
                    syncStyleClass("sapUiSizeCompact", this.getView(), oBusyDialog);
                    return oBusyDialog;
                }.bind(this));
            }

            this._pBusyDialog.then(function (oBusyDialog) {
                oBusyDialog.open();
                this.simulateServerRequest();
            }.bind(this));
        },

        simulateServerRequest: function () {
            iTimeoutId = setTimeout(function () {
                this._pBusyDialog.then(function (oBusyDialog) {
                    oBusyDialog.close();
                });
            }.bind(this), 3000);
        },
        onDialogClosed: function (oEvent) {
            clearTimeout(iTimeoutId);

            if (oEvent.getParameter("cancelPressed")) {
                MessageToast.show("The operation has been cancelled");
            } else {
                MessageToast.show("The operation has been completed");
            }
        }
    })
})

//smart table vs table / smart filter vs filter
//simple form with royal enfield icon login page