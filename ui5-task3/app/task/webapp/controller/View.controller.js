sap.ui.define([
    "sap/ui/core/mvc/Controller", "sap/ui/core/UIComponent", "sap/m/MessageToast", "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator", "sap/ui/core/Fragment", "sap/ui/export/Spreadsheet"
], (Controller, UIComponent, MessageToast, Filter, FilterOperator, Fragment, Spreadsheet) => {
    "use strict";
    return Controller.extend("task.controller.View", {
        onInit: function () {

        },
        async onDetails() {
            if (!this.dialog) {

                this.dialog = await this.loadFragment({
                    name: "task.view.form"
                    // id: this.getView().getId()
                });
            }

            this.dialog.open();
            // this.dialog ??= await this.loadFragment({
            //     name: "task.view.form",
            //     id: this.getView().getId()
            // });
            // this.dialog.open();
        },
        onCloseDialog() {
            // this.dialog?.close();
            this.byId("helloDialog")?.close();
        },
        onVendor(event) {
            const filter = [];
            const query = event.getParameter("query");
            if (query) {
                filter.push(new Filter("name", FilterOperator.Contains, query))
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

        processCSV(sCsvText) {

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

                this.uploadToOData(aData);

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

        processExcel(oArrayBuffer) {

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

                this.uploadToOData(aData);
            } catch (oError) {
                this.setUploadMessage(
                    "Excel Parse Error : " + oError.message,
                    "Error"
                );
            }
        },


        async uploadToOData(aData) {
            console.log("Inside uploadToOData Odata : ", aData);

            const oModel = this.getView().getModel();
            const oBinding = this.byId("tb1").getBinding("items");
            // const oBinding = oModel.bindList("/Vendor");

            try {

                for (const oRow of aData) {
                    console.log(oRow);
                    console.log("ID : ", oRow.ID);
                    // console.log("City : ", oRow.city);
                    // console.log("Keys : ", Object.keys(oRow));

                    oBinding.create({
                        ID: String(oRow.ID),
                        vendorCode: oRow.vendorCode,
                        name: oRow.name,
                        email: oRow.email,
                        address: oRow.address,
                        city: oRow.city,
                        phoneNo: String(oRow.phoneNo),
                        paymentTerms: oRow.paymentTerms,
                        registerDate: oRow.registerDate,
                        currency: oRow.currency,
                        status: oRow.status
                    });
                }

                await oModel.submitBatch("$auto");
                  oBinding.refresh();

        MessageToast.show(
            `${aData.length} records uploaded successfully`
        );


                // this.setUploadMessage(
                //     `${aData.length} records uploaded successfully`,
                //     "Succes"
                // );

                // oModel.refresh();
            } catch (oError) {
                this.setUploadMessage(
                    oError.message,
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

            const oVendorCodeInput =
                Fragment.byId(sViewId, "inputVendorCode");
            const oNameInput =
                Fragment.byId(sViewId, "inputName");
            const oEmailInput =
                Fragment.byId(sViewId, "inputEmail");
            const oAddressInput =
                Fragment.byId(sViewId, "inputAddress");
            const oCityInput =
                Fragment.byId(sViewId, "inputCity");
            const oPhoneInput =
                Fragment.byId(sViewId, "inputPhone");
            const oPaymentInput =
                Fragment.byId(sViewId, "inputPayment");
            const oRegisterInput =
                Fragment.byId(sViewId, "inputRegister");
            const oCurrencyInput =
                Fragment.byId(sViewId, "inputCurrency");
            const oStatusInput =
                Fragment.byId(sViewId, "inputStatus");
            console.log("VendorCode:", oVendorCodeInput);
            console.log("Name:", oNameInput);
            console.log("Email:", oEmailInput);
            console.log("Address:", oAddressInput);
            console.log("City:", oCityInput);
            console.log("Phone:", oPhoneInput);
            console.log("Payment:", oPaymentInput);
            console.log("Register:", oRegisterInput);
            console.log("Currency:", oCurrencyInput);
            console.log("Status:", oStatusInput);
            // console.log("Vendor Code:", oVendorCodeInput);
            // console.log("Name:", oNameInput);
            // console.log("Address:", oAddressInput);
            // console.log("City:", oCityInput);
            // console.log("Phone:", oPhoneInput);
            // console.log("Status:", oStatusInput);

            const oPayload = {
                vendorCode: oVendorCodeInput.getValue().trim(),
                name: oNameInput.getValue().trim(),
                email: oEmailInput.getValue().trim(),
                address: oAddressInput.getValue().trim(),
                city: oCityInput.getValue().trim(),
                phoneNo: oPhoneInput.getValue().trim(),
                paymentTerms: oPaymentInput.getValue().trim(),
                registerDate: oRegisterInput.getValue().trim(),
                currency: oCurrencyInput.getValue().trim(),
                status: oStatusInput.getSelectedKey()
            };

            // validation
            if (!oPayload.vendorCode) {
                MessageToast.show("Vendor Code is mandatory");
                return;
            }

            if (!oPayload.name) {
                MessageToast.show("Name is mandatory");
                return;
            }
            if (!oPayload.email) {
                MessageToast.show("Email ID is mandatory");
                return;
            }

            if (!oPayload.address) {
                MessageToast.show("Address is mandatory");
                return;
            }

            if (!oPayload.city) {
                MessageToast.show("City is mandatory");
                return;
            }

            if (!oPayload.phoneNo) {
                MessageToast.show("Phone Number is mandatory");
                return;
            }


            if (!oPayload.paymentTerms) {
                MessageToast.show("Payment Terms is mandatory");
                return;
            }
            if (!oPayload.registerDate) {
                MessageToast.show("Register Date is mandatory");
                return;
            }
            if (!oPayload.currency) {
                MessageToast.show("Currency is mandatory");
                return;
            }


            if (!oPayload.status) {
                MessageToast.show("Status is mandatory");
                return;
            }

            try {

                const oListBinding =
                    this.byId("tb1").getBinding("items");

                const oContext =
                    oListBinding.create(oPayload);

                await oContext.created();

                MessageToast.show(
                    "Vendor created successfully"
                );

                this.dialog.close();

                oVendorCodeInput.setValue("");
                oNameInput.setValue("");
                oEmailInput.setValue("");
                oAddressInput.setValue("");
                oCityInput.setValue("");
                oPhoneInput.setValue("");
                oPaymentInput.setValue("");
                oRegisterInput.setValue("");
                oCurrencyInput.setValue("");
                oStatusInput.setSelectedKey("");

            } catch (oError) {

                console.error(oError);

                MessageToast.show(
                    "Failed to create vendor"
                );
            }
        },
        onExportExcel() {

            const oTable = this.byId("tb1");
            const oBinding = oTable.getBinding("items");

            const aContexts = oBinding.getCurrentContexts();

            const aData = aContexts.map((oContext) => {
                const oObject = oContext.getObject();

                return {
                    vendorCode: oObject.vendorCode,
                    name: oObject.name,
                    email: oObject.email,
                    address: oObject.address,

                    city: oObject.city,
                    phoneNo: oObject.phoneNo,
                    paymentTerms: oObject.paymentTerms,
                    registerDate: oObject.registerDate,
                    currency: oObject.currency,
                    status: oObject.status
                };
            });

            const aColumns = [
                {
                    label: "Vendor Code",
                    property: "vendorCode"
                },
                {
                    label: "Name",
                    property: "name"
                },
                {
                    label: "Email ID",
                    property: "email"
                },
                {
                    label: "Address",
                    property: "address"
                },
                {
                    label: "Phone Number",
                    property: "phoneNo"
                },
                {
                    label: "City",
                    property: "city"
                },
                {
                    label: "Payment Terms",
                    property: "paymentTerms"
                },
                {
                    label: "Register Date",
                    property: "registerDate"
                },
                {
                    label: "Currency",
                    property: "currency"
                },
                {
                    label: "Status",
                    property: "status"
                }
            ];

            const oSheet = new Spreadsheet({
                workbook: {
                    columns: aColumns
                },
                dataSource: aData,
                fileName: "Vendor_Export.xlsx"
            });

            oSheet.build()
                .then(() => {
                    MessageToast.show("Export completed");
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
                vendorCode: "",
                name: "",
                email: "",
                address: "",
                city: "",
                phoneNo: "",
                paymentTerms: "",
                registerDate: "",
                currency: "",
                status: "Active"
            });

            MessageToast.show(
                "New vendor row created"
            );
        },

        onPress(event) {
            const item = event.getSource();
            const router = UIComponent.getRouterFor(this);
            router.navTo("ObjectPage", {
                ID: window.encodeURIComponent(item.getBindingContext().getPath().substring(1))
            });
        }

    });
});