sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/project1/test/integration/pages/BookList",
	"ns/project1/test/integration/pages/BookObjectPage"
], function (JourneyRunner, BookList, BookObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/project1') + '/test/flp.html#app-preview',
        pages: {
			onTheBookList: BookList,
			onTheBookObjectPage: BookObjectPage
        },
        async: true
    });

    return runner;
});

