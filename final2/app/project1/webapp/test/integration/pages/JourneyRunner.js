sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"apr/project1/test/integration/pages/AprPurchaseRequisitionList",
	"apr/project1/test/integration/pages/AprPurchaseRequisitionObjectPage"
], function (JourneyRunner, AprPurchaseRequisitionList, AprPurchaseRequisitionObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('apr/project1') + '/test/flp.html#app-preview',
        pages: {
			onTheAprPurchaseRequisitionList: AprPurchaseRequisitionList,
			onTheAprPurchaseRequisitionObjectPage: AprPurchaseRequisitionObjectPage
        },
        async: true
    });

    return runner;
});

