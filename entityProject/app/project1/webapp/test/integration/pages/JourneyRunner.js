sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"project1/test/integration/pages/TraineeList",
	"project1/test/integration/pages/TraineeObjectPage"
], function (JourneyRunner, TraineeList, TraineeObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('project1') + '/test/flp.html#app-preview',
        pages: {
			onTheTraineeList: TraineeList,
			onTheTraineeObjectPage: TraineeObjectPage
        },
        async: true
    });

    return runner;
});

