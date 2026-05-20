sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"apr/approver/test/integration/pages/AprPurchaseRequisitionList",
	"apr/approver/test/integration/pages/AprPurchaseRequisitionObjectPage"
], function (JourneyRunner, AprPurchaseRequisitionList, AprPurchaseRequisitionObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('apr/approver') + '/test/flp.html#app-preview',
        pages: {
			onTheAprPurchaseRequisitionList: AprPurchaseRequisitionList,
			onTheAprPurchaseRequisitionObjectPage: AprPurchaseRequisitionObjectPage
        },
        async: true
    });

    return runner;
});

