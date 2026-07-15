using {vendorManagement as v} from '../db/schema';

service ProcurementService {
    entity Vendor  @(restrict:[
        {
            grant : ['READ'],
            to : ['authenticated-user']
        },
        {
            grant:['CREATE','UPDATE','DELETE'],
            to: ['Buyer','Admin']
        }
    ])      as projection on v.Vendor;

    @odata.draft.enabled
    @cds.redirection.target
    action CreatePO(po_ID: String, pr_ID: String);

    entity ReqPurchaseRequisition @(restrict: [
        {
            grant: ['READ'],
            to   : ['PR.Read']
        },

        {
            grant: [
                'CREATE',
                'UPDATE'
            ],
            to   : ['PR.Write']
        },
        {
            grant :['CREATE','READ','UPDATE','DELETE'],
            to : ['Admin']
        }

    ])                   as projection on v.PurchaseRequisition
        actions {
            action SubmitPR();
        };

    entity PRLineItems   as projection on v.PRLineItems;
    entity PurchaseOrder @(restrict:[
        {
            grant : ['READ'],
            to: [PO.Read]
        },
        {
            grant : ['CREATE','UPDATE'],
            to :[PO.Write]
        }
    ])as projection on v.PurchaseOrder;
    entity POLineItems   as projection on v.POLineItems;

    entity GoodsReceipts as projection on v.GoodsReceipts;
    action ConfirmReceipt(ID: String, receivedQty: Integer);
    entity Employee      as projection on v.Employee;
}

service ReceiptService {
    entity Vendor                 as projection on v.Vendor;

    @cds.redirection.target
    @odata.draft.enabled
    entity AprPurchaseRequisition  @(restrict: [{
                grant: 'EXECUTE',
                to   : ['PR.Approve', 'Admin.All']
            }]) as projection on v.PurchaseRequisition
        actions {
            action ApprovePR();
        };
    @(restrict:[
        {
        grant:'EXECUTE',
        to : ['PO.Approve','Admin.All']
       }
    ])
    action  ApprovePO(ID: String); 
    action   RejectPO(ID: String, reason: String);
    entity PurchaseOrder          as projection on v.PurchaseOrder;
    entity GoodsReceipts @(restrict:[{
        grant:'CREATE',
        to:['GR.Create']
    }])       as projection on v.GoodsReceipts;
    action   ConfirmReceipt(ID: UUID, receivedQty: Integer);

    entity Employee               as projection on v.Employee;
    function getPendingDeliveries() returns Integer;
    entity LineReceipt            as projection on v.LineReceipt;


}
