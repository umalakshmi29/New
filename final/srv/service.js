const cds = require('@sap/cds');
const { SELECT, UPDATE, UPSERT, INSERT } = require('@sap/cds/lib/ql/cds-ql');
const { v4: uuid } = require('uuid');
module.exports = cds.service.impl(async function () {
  this.on('SubmitPR', 'ReqPurchaseRequisition', async (req) => {
    const { ID } = req.params[0];
    const pr = await SELECT.one.from('PurchaseRequisition').where({ ID });
    if (!pr) {
      return req.error(404, 'ID not found');
    }
    if (!pr.quantity && !pr.estimatedUnitCost)
      return req.error(400, 'Please Fill All The Fields');
    await UPDATE('PurchaseRequisition').set({ status: 'Submitted' }).where({ ID });
  })

  this.on('ApprovePR', 'AprPurchaseRequisition', async (req) => {
    const { ID } = req.params[0];

    const pr = await SELECT.one.from('PurchaseRequisition').where({ ID });
    if (!pr) {
      req.error(404, 'ID not found')
    }
    if (pr.status !== 'Submitted') {
      req.error('Invalid Choice');
    }

    await UPDATE('PurchaseRequisition').set({ status: 'Approved' }).where({ ID });
    return "Successfully Approved";
  })

  this.on('CreatePO', async (req) => {
    const { ID } = req.params[0];
    const pr = await SELECT.one.from('PurchaseRequisition').where({ ID });
    console.log(pr);
    if (!pr) {
      return req.error(400, 'ID not found');
    }
    if (pr.status !== 'Approved') {
      return req.error('Invalid Entry')
    }
    const { vendor_ID } = req.data;

    const poId = uuid();
    await INSERT.into('PurchaseOrder').entries({
      ID: poId,
      vendor_ID: vendor_ID,
      prReference_ID: pr.ID,
      status: 'Created',
      totalValue: pr.quantity * pr.estimatedUnitCost
    });
    return "Successfully Created"
  })
  this.before(['CREATE', 'UPDATE'], 'PRLineItems', async (req) => {
    const { pr_ID } = req.data
    const pr = await SELECT.one.from('PurchaseRequisition').where({ ID: pr_ID });
    if (!pr) {
      req.error(400, 'ID not Found');
    }
    totalValue = pr.quantity * pr.estimatedUnitCost;
  });
  //  this.before(['CREATE', 'UPDATE'], 'PurchaseOrder', async (req) => {
  //   const items = req.data.lineItems || [];
  //   let total = 0;
  //   for (const item of items) {
  //       total += item.quantity * item.unitPrice;
  //   }
  //   console.log(items.quantity)
  //   req.data.totalValue = total;
  //   console.log(total)
  // });

  this.on('ApprovePO', async (req) => {
    const { ID } = req.params[0];
    const po = await SELECT.one.from('PurchaseOrder').where({ ID });
    console.log(po);
    if (!po) {
      req.error(400, 'ID not found');
    }
    if (po.status !== 'Created') {
      req.error("Invalid");
    }
    const line = await SELECT.one.from('POLineItems').where({ purchaseOrder_ID: ID });
    console.log(line)
    const pr = await SELECT.one.from('PRLineItems').where({ ID: po.prLine_ID });
    if (pr.totalValue > line.LineTotal) {
      req.error('Cannot Accepted')
    }
    await UPDATE('PurchaseOrder').set({ status: 'Approved' }).where({ ID })
    return "Approved"
  })
  this.on('RejectPO', async (req) => {
    const { ID } = req.params[0];
    const po = await SELECT.one.from('PurchaseOrder').where({ ID });
    if (!po) {
      req.error(400, 'ID not found');
    }
    await UPDATE('PurchaseOrder').set({ status: 'Rejected' }).where({ ID })
  })

  this.on('ConfirmReceipt', async (req) => { 
    const { ID } = req.params[0]; 
    const { receivedQty } = req.data; 
    const receipt = await SELECT.one.from('GoodsReceipts').where({ ID }); 
    if (!receipt) { 
      req.error(400, 'Invalid ID'); 
    } 
    const po = await SELECT.one.from('POLineItems').where({ ID: receipt.poLine_ID }); 
    console.log(po.deliveryQty); 
    const qty = Number(req.data.receivedQty); 
    po.deliveryQty = (po.deliveryQty || 0) + receivedQty 
    await UPDATE('POLineItems').set({ deliveryQty: po.deliveryQty }).where({ ID: po.ID }); 
    console.log(po.deliveryQty);
   })
  // this.on('ConfirmReceipt', async (req) => {
  //   const {ID} = req.params[0];
  //   // const { poID, receivedQty } = req.data;
  //   const qty = Number(req.data.receivedQty);
  //   if (!qty || qty <= 0) {
  //     return req.error(400, 'Invalid received quantity');
  //   }
  //     const receipt = await SELECT.one
  //       .from('GoodsReceipts')
  //       .where({ ID });

  //   if (!receipt) {
  //       return req.error(404, 'Goods Receipt not found');
  //   }
  //   const po = await SELECT.one
  //     .from('POLineItems')
  //     .where({ID: receipt.poLine_ID });
  //   if (!po) {
  //     return req.error(404, 'PO Line not found');
  //   }
  //   console.log('Before Delivery Qty:', po.deliveryQty);
  //   po.deliveryQty =
  //     Number(po.deliveryQty || 0) + qty;
  //   if (po.deliveryQty > po.quantity) {
  //     return req.error(400, 'Received quantity exceeds ordered quantity');
  //   }
  //   await UPDATE('POLineItems')
  //     .set({
  //       deliveryQty: po.deliveryQty
  //     })
  //     .where({ ID: po.ID });
  //   if (po.deliveryQty >= po.quantity) {
  //     await UPDATE('PurchaseOrder')
  //       .set({ status: 'Delivered' })
  //       .where({ ID:receipt.purchaseOrder_ID});
  //   }
  //   console.log('After Delivery Qty:', po.deliveryQty);
  //   return {
  //     message: 'Receipt Confirmed',
  //     deliveryQty: po.deliveryQty
  //   };

  // })
  this.before(['CREATE','UPDATE'],'PRLineItems', async(req)=>{
    const {pr_ID} = req.data;
    const pr =await SELECT.one.from('PurchaseRequisition').where({ID:pr_ID});
    console.log(pr);
    if(!pr){
      req.error(400, 'Invalid Purchase Requisition');
    }
    req.data.totalValue = Number(pr.quantity) * Number(pr.estimatedUnitCost); 
  })
  this.on('getPendingDeliveries', async (req) => {
    const result = await SELECT.one
      .from('GoodsReceipts')
      .columns('count(*) as count')
      .where({ status: 'Pending' });

    return result.count;
  })
});
