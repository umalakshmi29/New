// namespace space;
// @cds.persistence.table
// entity Sample{
//     key SalesContract: UUID;
//     SalesContractType:String;
//     SalesContractDate:Date;
//     SalesContractApprovalReason:String;
// }



//service.cds
// using { API_SALES_CONTRACT_SRV as srv } from '../db/external/API_SALES_CONTRACT_SRV';

// using { Space as s } from '../db/external'

// service ExternalSrv {

//     entity Sales as projection on srv.A_SalesContract;
//     entity SalesView as projection on s.SalesView;

// }
 

     //  entity viewState as projection on view;
     
   
    // @cds.persistence.table
    // entity Sample as projection on s.Sample;


//service.js
// const cds = require('@sap/cds');
// const { UPSERT } = require('@sap/cds/lib/ql/cds-ql');
// const e = require('express');
// module.exports = cds.service.impl(async function(){
//     const srv = await cds.connect.to('API_SALES_CONTRACT_SRV');
//     const { Sales, SalesView } =this.entities;
//     console.log(this.name)
//     this.on('READ','Sales',async(req)=>{
//       //  console.log(req.query);
//        console.log(req.target.name)
//        const result = await srv.run(req.query);
//        return result;
//     })
//      this.on('READ','SalesView' ,async(req)=>{
//       //  console.log(req.query);
//        const result = await srv.run(req.query);
//        return result;
//     })
   //  this.on('READ','Sample', async(req)=>{
   //     const data = await srv.run(req.query);
   //     for(const e of data){
   //        await UPSERT.into(Sample).entries({
   //         SalesContract:e.SalesContract,
   //         SalesContractType:e.SalesContractType,
   //         SalesContractDate:e.SalesContractDate,
   //         SalesContractApprovalReason:e.SalesContractApprovalReason
   //     });
   //     }
   //    return data;
   //  })
// })