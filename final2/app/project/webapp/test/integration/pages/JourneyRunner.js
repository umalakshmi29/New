sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"req/project/test/integration/pages/ReqPurchaseRequisitionList",
	"req/project/test/integration/pages/ReqPurchaseRequisitionObjectPage"
], function (JourneyRunner, ReqPurchaseRequisitionList, ReqPurchaseRequisitionObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('req/project') + '/test/flp.html#app-preview',
        pages: {
			onTheReqPurchaseRequisitionList: ReqPurchaseRequisitionList,
			onTheReqPurchaseRequisitionObjectPage: ReqPurchaseRequisitionObjectPage
        },
        async: true
    });

    return runner;
});

