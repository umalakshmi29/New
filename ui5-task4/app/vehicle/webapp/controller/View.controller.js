sap.ui.define([
    "sap/ui/core/mvc/Controller", "sap/ui/core/UIComponent", "sap/ui/core/Fragment", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "sap/ui/export/Spreadsheet", "sap/m/MessageToast", "sap/m/MessageBox", "sap/ui/model/json/JSONModel"
], (Controller, UIComponent, Fragment, Filter, FilterOperator, Spreadsheet, MessageToast, MessageBox, JSONModel) => {
    "use strict";

    return Controller.extend("vm.vehicle.controller.View", {
        onInit() {
            const oViewModel = new JSONModel({
                editMode: false,
                uploadMessage: "",
                uploadMessagetype: "Information"
            });

            this.getView().setModel(oViewModel, "appView");
        },
        onNav(event) {
            const item = event.getSource();
            const router = UIComponent.getRouterFor(this);
            router.navTo("ObjectPage", {
                ID: window.encodeURIComponent(item.getBindingContext().getPath().substring(1))
            });
        },
        async onAdd() {
            if (!this.dialog) {
                this.dialog = await this.loadFragment({
                    name: "vm.vehicle.view.form"
                });
            }
            this.dialog.open();
        },
        onCloseDialog() {
            this.dialog?.close();
        },
        onEditTable() {
            const oViewModel = this.getView().getModel("appView");
            oViewModel.setProperty("/editMode", true);
            this.byId("saveAllButton").setVisible(true);
            this.byId("cancelEditButton").setVisible(true);
        },
        async onSave() {

            const oModel = this.getView().getModel();
            const oViewModel = this.getView().getModel("appView");

            try {

                await oModel.submitBatch("vehicleBatch");

                oViewModel.setProperty("/editMode", false);

                this.byId("saveAllButton").setVisible(false);
                this.byId("cancelEditButton").setVisible(false);

                MessageToast.show(
                    "All vehicle changes saved successfully"
                );

            } catch (oError) {
                console.error("Batch save error:", oError);
                MessageBox.error(
                    "Failed to save vehicle changes"
                );
            }
        },
        onCancel() {
            const oModel = this.getView().getModel();
            const oViewModel = this.getView().getModel("appView");
            oModel.resetChanges("vehicleBatch");
            oViewModel.setProperty("/editMode", false);
            this.byId("saveAllButton").setVisible(false);
            this.byId("cancelEditButton").setVisible(false);
            MessageToast.show(
                "Changes discarded"
            );
        },
        // async onSaveAll() {
        //     const oModel = this.getView().getModel("appView");
        //     try {
        //         await oModel.submitBatch("$auto");
        //         MessageToast.show(
        //             "All vehicle changes saved successfully"
        //         );
        //         const oViewModel =
        //             this.getView().getModel("appView");
        //         oViewModel.setProperty("/editMode", false);
        //         this.byId("saveAllButton").setVisible(false);
        //         this.byId("cancelEditButton").setVisible(false);
        //     } catch (oError) {
        //         console.error(
        //             "Batch save error:",
        //             oError
        //         );
        //         MessageBox.error(
        //             "Failed to save vehicle changes: " +
        //             oError.message
        //         );
        //     }
        // },
        // onCancelEdit() {
        //     const oModel = this.getView().getModel();
        //     oModel.resetChanges("$auto");
        //     const oViewModel =
        //         this.getView().getModel();
        //     oViewModel.setProperty("/editMode", false);
        //     this.byId("saveAllButton").setVisible(false);
        //     this.byId("cancelEditButton").setVisible(false);
        //     MessageToast.show(
        //         "Changes cancelled"
        //     );
        // },
        onVehicle(event) {
            const filter = [];
            const query = event.getParameter("query");
            if (query) {
                filter.push(new Filter("vehicleNo", FilterOperator.Contains, query))
            }
            const list = this.byId("tb1");
            const binding = list?.getBinding("items");
            binding?.filter(filter);
        },
        onFileChange(oEvent) {
            const oFile = oEvent.getParameter("files") && oEvent.getParameter("files")[0];
            if (!oFile) {
                return;
            }
            const sFileName = oFile.name.toLowerCase();
            const oReader = new FileReader();
            if (sFileName.endsWith(".xlsx") || sFileName.endsWith(".xls")) {
                oReader.onload = (e) => {
                    this.processExcel(e.target.result);
                };
                oReader.readAsArrayBuffer(oFile);
            }
            else if (sFileName.endsWith(".csv")) {
                oReader.onload = (e) => this.processCSV(e.target.result);
                oReader.readAsText(oFile);
            }
            else {
                MessageToast.show("Please Upload an Excel File");
            }
            oEvent.getSource().clear();
        },
        async processCSV(sCsvText) {
            try {
                const aLines = sCsvText.split(/\r\n|\n/).filter(l => l.trim().length > 0);
                console.log("aLines : ", aLines);
                if (aLines.length < 2) { throw new Error("No data rows found"); }
                const aHeaders = aLines[0].split(",").map(h => h.trim());
                // console.log("Headers : ", aHeaders);
                const aData = aLines.slice(1).map(sLine => {
                    const aCols = sLine.split(",").map(c => c.trim());
                    const oRow = {};
                    aHeaders.forEach((aHeaders, i) => {
                        console.log("Cols : ", aCols[i]);
                        oRow[aHeaders] = this.castValue(aCols[i]);
                    });
                    // console.log("Rows : ", oRow);
                    return oRow;
                });
                console.log("Data : ", aData);
                await this.uploadToOData(aData);
                this.setUploadMessage(`CSV parsed: ${aData.length} rows imported.`, "Success");
            } catch (oErr) {
                this.setUploadMessage("CSV parse error: " + oErr.message, "Error");
            }
        },
        castValue(vVal) {
            console.log("vVal : ", vVal);
            if (vVal === undefined || vVal === "") { return vVal; }
            if (!isNaN(vVal) && vVal.trim() !== "") { return Number(vVal); }
            return vVal;
        },
        async processExcel(oArrayBuffer) {
            if (typeof XLSX === "undefined") {
                this.setUploadMessage("XLSX library not loaded", "Error");
                return;
            }
            try {
                const oWorkbook = XLSX.read(oArrayBuffer, {
                    type: "array"
                });
                const sSheet = oWorkbook.SheetNames[0];
                const aData = XLSX.utils.sheet_to_json(
                    oWorkbook.Sheets[sSheet],
                    {
                        defval: ""
                    }
                );
                if (aData.length === 0) {
                    throw new Error("No data found in Excel file");
                }

                await this.uploadToOData(aData);
            } catch (oError) {
                this.setUploadMessage(
                    "Excel Parse Error : " + oError.message,
                    "Error"
                );
            }
        },
        async uploadToOData(aData) {

            console.log("Inside uploadToOData:", aData);

            const oModel = this.getView().getModel();
            const oBinding = this.byId("tb1").getBinding("items");

            try {
                const aCreatedContexts = [];
                for (const oRow of aData) {
                    const oPayload = {
                        vehicleNo: oRow.vehicleNo,
                        state: oRow.state,
                        price: Number(oRow.price),
                        tax: Number(oRow.tax),
                        newPrice: Number(oRow.newPrice),
                        registerDate: oRow.registerDate,
                        status: oRow.status,
                        year: Number(oRow.year),
                        mileage: Number(oRow.mileage),
                        brand: oRow.brand
                    };
                    console.log("Payload:", oPayload);
                    const oContext = oBinding.create(oPayload);
                    aCreatedContexts.push(oContext);
                }
                console.log(
                    "Created contexts:",
                    aCreatedContexts.length
                );

                await oModel.submitBatch("vehicleBatch");

                await Promise.all(
                    aCreatedContexts.map(
                        oContext => oContext.created()
                    )
                );

                MessageToast.show(
                    `${aData.length} records uploaded successfully`
                );

                this.setUploadMessage(
                    `${aData.length} records uploaded successfully`,
                    "Success"
                );

                oBinding.refresh();

            } catch (oError) {

                console.error(
                    "Batch upload failed:",
                    oError
                );

                MessageBox.error(
                    "File upload failed: " +
                    oError.message
                );

                this.setUploadMessage(
                    "File upload failed: " + oError.message,
                    "Error"
                );
            }
        },

        setUploadMessage(sMsg, sType) {
            const oViewModel = this.getView().getModel("appView");

            oViewModel.setProperty(
                "/uploadMessage",
                sMsg
            );

            oViewModel.setProperty(
                "/uploadMessagetype",
                sType
            );

            MessageToast.show(sMsg);
        },
        async onCreate() {

            const sViewId = this.getView().getId();

            const oVehicleNoInput =
                Fragment.byId(sViewId, "vehicleNoInput");
            const oBrandInput =
                Fragment.byId(sViewId, "brandInput");
            const oStateInput =
                Fragment.byId(sViewId, "stateInput");
            const oNewPriceInput =
                Fragment.byId(sViewId, "newPriceInput");
            const oYearInput =
                Fragment.byId(sViewId, "yearInput");
            const oMileageInput =
                Fragment.byId(sViewId, "mileageInput");
            const oStatusInput =
                Fragment.byId(sViewId, "statusInput");
            const oOldPriceInput =
                Fragment.byId(sViewId, "oldPriceInput");
            const oTaxInput =
                Fragment.byId(sViewId, "taxInput");
            const oRegisterInput =
                Fragment.byId(sViewId, "dateInput");
            // console.log("VendorCode:", oVendorCodeInput);
            // console.log("Name:", oNameInput);
            // console.log("Email:", oEmailInput);
            // console.log("Address:", oAddressInput);
            // console.log("City:", oCityInput);
            // console.log("Phone:", oPhoneInput);
            // console.log("Payment:", oPaymentInput);
            // console.log("Register:", oRegisterInput);
            // console.log("Currency:", oCurrencyInput);
            // console.log("Status:", oStatusInput);
            // console.log("Vendor Code:", oVendorCodeInput);
            // console.log("Name:", oNameInput);
            // console.log("Address:", oAddressInput);
            // console.log("City:", oCityInput);
            // console.log("Phone:", oPhoneInput);
            // console.log("Status:", oStatusInput);

            const oPayload = {
                vehicleNo: oVehicleNoInput.getValue().trim(),
                brand: oBrandInput.getValue().trim(),
                state: oStateInput.getValue().trim(),
                newPrice: Number(oNewPriceInput.getValue()),
                year: Number(oYearInput.getValue()),
                mileage: Number(oMileageInput.getValue()),
                status: oStatusInput.getSelectedKey(),
                price: Number(oOldPriceInput.getValue()),
                tax: Number(oTaxInput.getValue()),
                registerDate: oRegisterInput.getValue()
            };

            // validation
            if (!oPayload.vehicleNo) {
                MessageToast.show("Vehicle Number is mandatory");
                return;
            }

            if (!oPayload.brand) {
                MessageToast.show("Brand is mandatory");
                return;
            }
            if (!oPayload.state) {
                MessageToast.show("State is mandatory");
                return;
            }

            if (!oPayload.newPrice) {
                MessageToast.show("New Price is mandatory");
                return;
            }

            if (!oPayload.year) {
                MessageToast.show("Manufacture Year is mandatory");
                return;
            }

            if (!oPayload.mileage) {
                MessageToast.show("Mileage is mandatory");
                return;
            }
            if (!oPayload.status) {
                MessageToast.show("Status is mandatory");
                return;
            }
            if (!oPayload.price) {
                MessageToast.show("Old Price is mandatory");
                return;
            }
            if (!oPayload.tax) {
                MessageToast.show("Tax is mandatory");
                return;
            }


            if (!oPayload.registerDate) {
                MessageToast.show("Register Date is mandatory");
                return;
            }
            try {
                const oModel = this.getView().getModel();
                const oListBinding =
                    this.byId("tb1").getBinding("items");
                const oContext =
                    oListBinding.create(oPayload);
                await oModel.submitBatch("vehicleBatch");
                MessageToast.show(
                    "Vehicle created successfully"
                );
                this.dialog.close();
                oVehicleNoInput.setValue("");
                oBrandInput.setValue("");
                oStateInput.setValue("");
                oNewPriceInput.setValue("");
                oYearInput.setValue("");
                oMileageInput.setValue("");
                oStatusInput.setValue("");
                oOldPriceInput.setValue("");
                oTaxInput.setValue("");
                oRegisterInput.setSelectedKey("");

            } catch (oError) {

                console.error(oError);

                MessageToast.show(
                    "Failed to create vendor"
                );
            }
        },
        onSummary: async function () {

            try {
                const oModel = this.getView().getModel();

                const oOperation = oModel.bindContext("/summary(...)");

                await oOperation.execute();

                const aResult = oOperation.getBoundContext().getObject();

                console.log("Summary:", aResult);

                MessageBox.information(
                    aResult.value.join("\n"),
                    {
                        title: "Vehicle Summary"
                    }
                );

            } catch (oError) {
                MessageBox.error(
                    "Failed to load vehicle summary: " + oError.message
                );
            }
        },

        onExportExcel() {

            const oTable = this.byId("tb1");
            const oBinding = oTable.getBinding("items");

            if (!oBinding) {
                MessageToast.show("Table binding not found");
                return;
            }

            const aContexts = oBinding.getCurrentContexts();

            if (!aContexts.length) {
                MessageToast.show("No vehicle data available for export");
                return;
            }
            const aData = aContexts.map((oContext) => {
                const oObject = oContext.getObject();
                return {
                    vehicleNo: oObject.vehicleNo || "",
                    brand: oObject.brand || "",
                    state: oObject.state || "",
                    price: oObject.price || "",
                    tax: oObject.tax || "",
                    newPrice: oObject.newPrice || "",
                    registerDate: oObject.registerDate || "",
                    status: oObject.status || "",
                    year: oObject.year || "",
                    mileage: oObject.mileage || ""
                };
            });
            const aColumns = [
                {
                    label: "Vehicle Number",
                    property: "vehicleNo"
                },
                {
                    label: "Brand",
                    property: "brand"
                },
                {
                    label: "State",
                    property: "state"
                },
                {
                    label: "Old Price",
                    property: "price"
                },
                {
                    label: "Tax",
                    property: "tax"
                },
                {
                    label: "New Price",
                    property: "newPrice"
                },
                {
                    label: "Register Date",
                    property: "registerDate"
                },
                {
                    label: "Status",
                    property: "status"
                },
                {
                    label: "Year",
                    property: "year"
                },
                {
                    label: "Mileage",
                    property: "mileage"
                }
            ];

            const oSettings = {
                workbook: {
                    columns: aColumns
                },
                dataSource: aData,
                fileName: "Vehicle_Export.xlsx"
            };
            const oSheet = new Spreadsheet(oSettings);
            oSheet.build()
                .then(() => {
                    MessageToast.show("Excel export completed successfully");
                })
                .catch((oError) => {
                    console.error("Excel export error:", oError);
                    MessageToast.show("Excel export failed");
                })
                .finally(() => {
                    oSheet.destroy();
                });
        },
        onAddRow() {
            const oBinding =
                this.byId("tb1").getBinding("items");
            const oContext = oBinding.create({
                vendorNo: "",
                state: "",
                price: 0,
                tax: 0,
                newPrice: 0,
                registerDate: "",
                status: "",
                year: 0,
                mileage: 0,
                brand: ""
            });

            MessageToast.show(
                "New vehicle row created"
            );
        },
    });
});