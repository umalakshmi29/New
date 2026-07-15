const cds = require('@sap/cds');
const axios = require('axios');
const https = require('https');
require('dotenv').config()
module.exports = cds.service.impl(async function () {
  // this.before('*', (req) => {
  //   console.log(req.user.id);
  //   console.log(req.user.roles)
  // })
   this.before(['CREATE','UPDATE'],'ReqPurchaseRequisition' ,async(req)=>{
    const {vendor_ID} = req.data;
    const vendor = await SELECT.one.from('Vendor').where({ID:vendor_ID});
    if (!vendor) {
        return req.error(404, 'Vendor not found');
    }
    if(vendor.Status!=='Active'){
      return req.error(400,`Vendor ${vendor.vendorCode} Currently Unavailable. Please choose another vendor. `)
    }
  });
   this.after('READ', 'VenStatus', (data) => {
        data.forEach(item => {
            if (item.status === 'Active') item.criticality = 3;
            else if(item.status === 'Inactive') item.criticality =1
            else if (item.status === 'Blocked') item.criticality = 0;
        });
    });
  this.after('READ', ['ReqPurchaseRequisition','AprPurchaseRequisition'], (data) => {
        data.forEach(item => {
            if (item.status === 'Approved') item.criticality = 3;
            else if(item.status === 'Submitted') item.criticality =2
            else if (item.status === 'Draft') item.criticality = 1;
        });
    });
  this.on('SubmitPR', 'ReqPurchaseRequisition', async (req) => {
    const tx = cds.tx(req);
    const { ID } = req.params[0];
    const pr = await tx.run(
      SELECT.one.from('PurchaseRequisition').where({ ID }));
    if (!pr) {
      return req.error(404, 'Purchase Requisition not found');
    }
    if (!pr.quantity && !pr.estimatedUnitCost)
      return req.error(400, 'Please Fill All The Fields');
    await tx.run(UPDATE('PurchaseRequisition').set({ status: 'Submitted' }).where({ ID }));
    req.notify(`PR Request for the ${ID} Successfully Submitted `);

  })


  this.on('ApprovePR', 'AprPurchaseRequisition', async (req) => {
    // if (!req.user.is('PR.Approve')) {
    //   req.reject(403, 'Not authorized');
    // }
    const { ID } = req.params[0];
    const tx = cds.tx(req);
    const pr = await tx.run(SELECT.one.from('PurchaseRequisition').where({ ID }));
    if (!pr) {
      return req.error(404, 'Purchase Requisition not found')
    }
    if (pr.status !== 'Submitted') {
      return req.error(400, 'Only submitted PR can be approved');
    }
    await tx.run(UPDATE('PurchaseRequisition').set({ status: 'Approved' }).where({ ID }));
    req.notify(`PR Request for the ${ID} Successfully Approved `);
    // console.log('About to send alert for PR:', ID);
   const token = await generateToken();
 
    if (token) {
    await notify(ID, token);
    console.log('Alert sent ');
    } else {
    console.error('No token, skipping alert ');
    }
  })
  function getAnsCred () {
    try {
        const vcap = JSON.parse(process.env.VCAP_SERVICES || '{}');
        console.log(vcap[ 'alert-notification']);  
        return vcap[ 'alert-notification']?.[0]?.credentials;
    } catch (error) {
        return null
    }
}
  async function notify(name, token){   
    const creds = getAnsCred();
    if (!creds) {
   console.error("Alert Notification credentials not found");
   return;
}

const { url } = creds;
 
    const res = await axios.post(
        `${url}/cf/producer/v1/resource-events`,
            {
                eventType   : "Approval",
                severity    : "INFO",
                subject     : "PR Approved Successfully",
                body        : `Hi ${name}, successfully approved!`,
                category:   "NOTIFICATION",
                resource: {
                    resourceName:     "final2-srv",
                    resourceType:     "application",
                    resourceInstance:  "0"
                
            }
            },
            {
                headers : {
                    Authorization   : `Bearer ${token}`,
                    "Content-Type"  : "application/json"
                },
                httpsAgent: new https.Agent({ rejectUnauthorized: false }),
                proxy: false
            }
        );
 
}
async function generateToken() {  
    const { oauth_url, client_id, client_secret, url} = getAnsCred();
 
    const res = await axios.post(`${oauth_url}`,
        "grant_type=client_credentials",
        {
           headers : {
                "Content-Type" : "application/x-www-form-urlencoded"
            },
            auth : {
                username : client_id,
                password : client_secret
            }
        }
    );
      const token = res.data.access_token;
    if(!token){
        console.log('Failed to fetch token');
    }
    console.log(`Token received : ${token}`);
    return token;
    // return res.data.access_token;
}

  this.on('CreatePO', async (req) => {
    const tx = cds.tx(req);
    const { po_ID, pr_ID } = req.data;
    const pr = await tx.run(SELECT.one.from('PurchaseRequisition').where({ ID: pr_ID }));
    console.log(pr);
    if (!pr) {
      return req.error(404, 'Purchase Requisition not found');
    }
    //  const po = await SELECT.one.from('PurchaseOrder').where({ ID:po_ID });
    // console.log(po);
    if (!po_ID) {
      return req.error(404, 'Purchase Order not found');
    }
    if (pr.status !== 'Approved') {
      return req.error(400, 'PR must be Approved')
    }

    // const poId = uuid();
    await tx.run(UPSERT.into('PurchaseOrder').entries({
      ID: po_ID,
      vendor_ID: pr.vendor_ID,
      prReference_ID: pr.ID,
      status: 'Created',
      totalValue: pr.quantity * pr.estimatedUnitCost
    }));
    await tx.run(UPDATE('PurchaseRequisition')
      .set({
        poRef_ID: po_ID
      })
      .where({
        ID: pr_ID
      }));
    req.notify('Purchase Order created successfully');
  })
  // this.before(['CREATE', 'UPDATE'], 'PRLineItems', async (req) => {
  //   const { pr_ID } = req.data;
  //   const pr = await SELECT.one.from('PurchaseRequisition').where({ ID: pr_ID });
  //   if (!pr) {
  //     req.error(400, 'ID not Found');
  //   }
  //   totalValue = pr.quantity * pr.estimatedUnitCost;
  // });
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
    const { ID} = req.data;
    const tx = cds.tx(req);
    if (!ID) {
      return req.error(400, 'ID is required')
    }
    const po = await tx.run(
      SELECT.one.from('PurchaseOrder').where({ ID }));
    if (!po) {
      req.reject(404, 'PO not found');
    }
    if (po.status !== 'Created') {
      req.reject("Invalid");
    }
    const line = await tx.run(SELECT.one.from('POLineItems').where({ purchaseOrder_ID: ID }));
    console.log(line)
    // const pr = await tx.run(SELECT.one.from('PRLineItems').where({ ID: po.prLine_ID }));
    if (po.totalValue > line.lineTotal) {
      req.reject('Cannot Accepted')
    }
    await tx.run(UPDATE('PurchaseOrder').set({ status: 'Approved' }).where({ ID }));
    req.notify("Purchase Order approved successfully");
  })
  this.on('RejectPO', async (req) => {
    const tx = cds.tx(req);
    const { ID } = req.data;
    const po = await tx.run(SELECT.one.from('PurchaseOrder').where({ ID }));
    console.log(po)
    if (!po) {
      return req.error(400, 'ID not found');
    }
    await tx.run(UPDATE('PurchaseOrder').set({ status: 'Rejected' }).where({ ID }));
    req.notify("Purchase Order Request Rejected");
  })

  this.on('ConfirmReceipt', async (req) => {
    const { ID, receivedQty } = req.data;
    const tx = cds.tx(req);
    const receipt = await tx.run(SELECT.one.from('GoodsReceipts').where({ ID }));
    if (!receipt) {
      return req.error(400, 'Invalid ID');
    }
    if (!receipt.poLine_ID) {
    return req.error(400, 'PO Line reference missing');
  }
    const po = await tx.run(SELECT.one.from('POLineItems').where({ ID: receipt.poLine_ID }));
    console.log(po.deliveryQty);
    const qty = Number(req.data.receivedQty);
    po.deliveryQty = (po.deliveryQty || 0) + receivedQty
    await tx.run(UPDATE('POLineItems').set({ deliveryQty: po.deliveryQty }).where({ ID: po.ID }));
    console.log(po.deliveryQty);
    req.notify('GR Confirmed Successfully');
  })

  this.before(['CREATE', 'UPDATE'], 'PRLineItems', async (req) => {
    const { pr_ID } = req.data;
    const pr = await SELECT.one.from('PurchaseRequisition').where({ ID: pr_ID });
    console.log(pr);
    if (!pr) {
      return req.error(400, 'Invalid Purchase Requisition');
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
