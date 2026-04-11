const cds = require('@sap/cds');
module.exports = cds.service.impl(async function(){
    const srv = await cds.connect.to('API_SALES_CONTRACT_SRV');
    const {SalesView, SalesContracts, A_SalesContract} =this.entities;
    console.log(this.name);
    

    this.on('READ', SalesView, async (req) => {
        const result = await srv.run(
            SELECT.from('A_SalesContract').columns(
                'SalesContract',
                'SalesContractType',
                'SalesContractDate',
                'SalesContractApprovalReason',
            )
        );

        for (let r of result) {

            const exists = await SELECT.one.from(SalesView)
                .where({ SalesContract: r.SalesContract });

            if (!exists) {
                await INSERT.into(SalesView).entries({
                    SalesContract: r.SalesContract,
                    SalesContractType: r.SalesContractType,
                    SalesContractDate: r.SalesContractDate,
                    SalesContractApprovalReason: r.SalesContractApprovalReason,
                    client_ID: r.client_ID
                });
            }
        }
         return SELECT.from(SalesView).columns(
                'SalesContract',
                'SalesContractType',
                'SalesContractDate',
                'SalesContractApprovalReason',
                'client_ID'
          );
    });
    
    this.on('READ',SalesContracts,async(req)=>{
       console.log(req.query);
       const result = await srv.run(req.query);
       return result;
    })
    this.on('READ',A_SalesContract,async(req)=>{
       console.log(req.query);
       const result = await srv.run(req.query);
       return result;
    })

})