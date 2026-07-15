namespace vendorManagement;

using {managed} from '@sap/cds/common';

entity Vendor : managed {
    key ID           : String;
        vendorCode   : String;
        name         : String;
        category     : String;
        email        : String;
        paymentTerms : String;
        rating       : Decimal;
        Status       : String enum {
            Active;
            Inactive;
            Blocked;
        };
}

entity PurchaseRequisition : managed {
    key ID                  : String;
        vendor              : Association to Vendor;
        product             : String;
        requester           : Association to Employee;
        department          : String;
        itemDescription     : String;
        quantity            : Integer;
        estimatedUnitCost   : Decimal;
        approvalBy          : Association to Employee;
        status              : String enum {
            Draft;
            Submitted;
            Approved;
            Rejected;
        } default 'Draft';
        // virtual criticality : Integer;
        lineItem            : Composition of one PRLineItems
                                  on lineItem.pr = $self;
        poRef               : Association to PurchaseOrder;
        gR                  : Association to GoodsReceipts;
}

entity PRLineItems {
    key ID          : String;
        pr          : Association to PurchaseRequisition;
        description : String;
        totalValue  : Decimal;
}

entity PurchaseOrder : managed {
    key ID           : String;
        vendor       : Association to Vendor;
        prReference  : Association to PurchaseRequisition;
        lineItems    : Composition of one POLineItems
                           on lineItems.purchaseOrder = $self;
        status       : String enum {
            Approved;
            Rejected;
    Delivered;
    Created;
    };
        totalValue   : Decimal;
        approvalBy   : Association to Employee;
        deliveryDate : Date default current_date;
        prLine       : Association to PRLineItems;
}

entity POLineItems {
    key ID            : String;
        purchaseOrder : Association to PurchaseOrder;
        description   : String;
        quantity      : Integer;
        unitPrice     : Decimal;
        deliveryQty   : Integer;
        lineTotal     : Decimal = quantity * unitPrice;
}

entity GoodsReceipts {
    key ID            : String;
        purchaseOrder : Association to PurchaseOrder;
        receivedBy    : Association to Employee;
        receiptDate   : Date;
        lineReceipt   : Composition of many LineReceipt
                            on lineReceipt.goodReceipts = $self;
        status        : String enum {
            Pending;
            Partial;
            Completed;
        };
        receivedQty   : Integer;
        unitPrice     : Decimal;
        totalCost     : Decimal = receivedQty * unitPrice;
        poLine        : Association to POLineItems;
}

entity Employee {
    key ID          : String;
        empNo       : String;
        name        : String;
        department  : String;
        designation : String;
}

entity LineReceipt {
    key ID           : String;
        orderQty     : Integer;
        receivedQty  : Integer;
        item         : String;
        damageCount  : Integer;
        goodReceipts : Association to GoodsReceipts;
}
