using {vendorManagement as v} from '../db/schema';

service ProcurementService {
    @odata.draft.enabled
    entity Vendor
    //  @(restrict: [{
    //     grant: [
    //         'CREATE',
    //         'UPDATE',
    //         'DELETE',
    //         'READ'
    //     ],
    //     to   : [
    //         'Buyer',
    //         'Admin'
    //     ]
    // }])  
    as projection on v.Vendor;

    action CreatePO(po_ID: String, pr_ID: String);
  
    @cds.redirection.target
    @odata.draft.enabled
    entity ReqPurchaseRequisition 
    // @(restrict: [
    //     {
    //         grant: ['READ'],
    //         to   : ['PR.Read']
    //     },
    //     {
    //         grant: [
    //             'CREATE',
    //             'UPDATE'
    //         ],
    //         to   : ['PR.Write']
    //     },
    //     {
    //         grant: [
    //             'CREATE',
    //             'READ',
    //             'UPDATE',
    //             'DELETE'
    //         ],
    //         to   : ['Admin']
    //     }
    // ])                   
    as projection on v.PurchaseRequisition
    actions {
            action SubmitPR();
        };


    entity PRLineItems   as projection on v.PRLineItems;

    @odata.draft.enabled
    entity PurchaseOrder 
    // @(restrict: [
    //     {
    //         grant: ['READ'],
    //         to   : ['PO.Read']
    //     },
    //     {
    //         grant: [
    //             'CREATE',
    //             'UPDATE'
    //         ],
    //         to   : ['PO.Write']
    //     }
    // ])          
    as projection on v.PurchaseOrder;

    entity POLineItems  as projection on v.POLineItems;

    @odata.draft.enabled
    entity GoodsReceipts as projection on v.GoodsReceipts;
    action ConfirmReceipt(ID: String, receivedQty: Integer);

    @odata.draft.enabled
    entity Employee      as projection on v.Employee;
}

service ReceiptService {
    @odata.draft.enabled
    entity Vendor as projection on v.Vendor;
    

    @cds.redirection.target
    @odata.draft.enabled
    entity AprPurchaseRequisition as projection on v.PurchaseRequisition
        actions {
            // @(restrict: [{
            //     grant: 'ApprovePR',
            //     to   : [
            //         'PR.Approve',
            //         'Admin.All'
            //     ]
            // }])
            action ApprovePR()
        };
    // @(restrict: [{
    //     grant: 'ApprovePO',
    //     to   : [
    //         'PO.Approve',
    //         'Admin.All'
    //     ]
    // }])
    action   ApprovePO(ID: String);
    action   RejectPO(ID: String, reason: String);
    entity PurchaseOrder as projection on v.PurchaseOrder;
    
    entity GoodsReceipts 
    // @(restrict: [{
    //     grant: [
    //         'CREATE',
    //         'READ'
    //     ],
    //     to   : ['GR.Create']
    // }])      
    as projection on v.GoodsReceipts;

    action   ConfirmReceipt(ID: UUID, receivedQty: Integer);

    entity Employee               as projection on v.Employee;
    function getPendingDeliveries() returns Integer;
    entity LineReceipt            as projection on v.LineReceipt;
}
