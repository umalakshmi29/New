const cds=require('@sap/cds');
// const { UPDATE, SELECT } = require('@sap/cds/lib/ql/cds-ql');
module.exports= cds.service.impl(async function(){
    const LOG= cds.log('mock');

    const {Order} = this.entities;
     this.on('Approval',async(req)=>{
        const {ID}=req.data;
        const order = await SELECT.one.from(Order).where({ID})
       
        if (!order) {
            //return req.reject(404,"Order not found");
            LOG.warn('Not Found');
        }
        await UPDATE(Order).set({status:'Approved'}).where({ID});
    })

})