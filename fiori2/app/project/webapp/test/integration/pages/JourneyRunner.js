sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ba/project/test/integration/pages/BookList",
	"ba/project/test/integration/pages/BookObjectPage"
], function (JourneyRunner, BookList, BookObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ba/project') + '/test/flp.html#app-preview',
        pages: {
			onTheBookList: BookList,
			onTheBookObjectPage: BookObjectPage
        },
        async: true
    });

    return runner;
});

