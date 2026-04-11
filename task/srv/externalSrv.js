const cds = require('@sap/cds');
module.exports = cds.service.impl(async function(){
    const srv = await cds.connect.to('API_SALES_CONTRACT_SRV');
    
    const { A_SalesContract ,SalesContract } =this.entities;
    console.log(this.name)
    this.on('READ',A_SalesContract,async(req)=>{
       console.log(req.query);
       const result = await srv.run(req.query);
       return result;
    })
     this.on('READ',SalesContract,async(req)=>{
       console.log(req.query);
       const result = await srv.run(req.query);
       return result;
    })
})