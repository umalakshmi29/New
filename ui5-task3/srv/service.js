const cds = require('@sap/cds');
module.exports = cds.service.impl(async function(){
    // const {Vendor} =this.entities;
   this.before("CREATE","Vendor", async (req) => {

    const { vendorCode } = req.data;
      if (!vendorCode) {
            req.error(400, "Vendor Code is required");
        }

    const existing = await SELECT.one
        .from("Vendor")
        .where({ vendorCode });

    if (existing) {
        req.error(
            400,
            `Vendor Code ${vendorCode} already exists`
        );
    }

});
});