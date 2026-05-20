using {vendorManagement as v} from '../db/schema';
service ProcurementService{
    entity Vendor as projection on v.Vendor;
    @odata.draft.enabled
    @cds.redirection.target
    entity ReqPurchaseRequisition as projection on v.PurchaseRequisition actions{
        action SubmitPR() returns String;
        action CreatePO(vendor_ID:UUID);

    };
    entity PRLineItems as projection on v.PRLineItems;
    entity PurchaseOrder as projection on v.PurchaseOrder actions{
        action ApprovePO();
        action RejectPO(reason:String);
    };
    entity POLineItems as projection on v.POLineItems; 
    
   entity Employee as projection on v.Employee;
}

service ReceiptService{
    @odata.draft.enabled
    @cds.redirection.target
    entity AprPurchaseRequisition as projection on v.PurchaseRequisition actions {
        action ApprovePR();
    }
    entity GoodsReceipts as projection on v.GoodsReceipts actions{
       action ConfirmReceipt(ID:UUID, receivedQty:Integer);
    };

    function getPendingDeliveries() returns Integer; 
    entity LineReceipt as projection on v.LineReceipt;


    // action SubmitPR();
}