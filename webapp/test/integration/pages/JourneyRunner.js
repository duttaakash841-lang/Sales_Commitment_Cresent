sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/infocus/salescommitment/test/integration/pages/SalesList",
	"com/infocus/salescommitment/test/integration/pages/SalesObjectPage",
	"com/infocus/salescommitment/test/integration/pages/ItemObjectPage"
], function (JourneyRunner, SalesList, SalesObjectPage, ItemObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/infocus/salescommitment') + '/test/flp.html#app-preview',
        pages: {
			onTheSalesList: SalesList,
			onTheSalesObjectPage: SalesObjectPage,
			onTheItemObjectPage: ItemObjectPage
        },
        async: true
    });

    return runner;
});

