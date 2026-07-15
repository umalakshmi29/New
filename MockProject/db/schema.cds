namespace vendorManagement;

using {managed} from '@sap/cds/common';

entity Vendor : managed {
    key ID           : UUID;
        vendorCode   : String @Common.FieldControl: #Mandatory;
        name         : String @Common.FieldControl: #Mandatory;
        category     : String;
        email        : String @Common.FieldControl: #Mandatory;
        paymentTerms : String;
        rating       : Decimal;
        address      : String;
        pincode      : String;
        phoneNo      : String;
        Status       : String;
        virtual criticality: Integer;

}
annotate Vendor with @assert.unique: {
    vendorCode : [vendorCode],
    email      : [email],
    name : [name],
    address : [address],
    phoneNo : [phoneNo]
};


entity PurchaseRequisition : managed {
    key ID                  : UUID;
        prCode              : String   @assert.unique;
        vendor              : Association to Vendor;
        product             : String;
        requester           : Association to Employee;
        itemDescription     : String;
        quantity            : Integer;
        estimatedUnitCost   : Decimal;
        approvalBy          : Association to Employee;
        virtual criticality : Integer;
        status              : PRStatus default 'Draft';
        lineItem            : Composition of many PRLineItems
                                  on lineItem.pr = $self;
        poRef               : Association to many PurchaseOrder
                                  on poRef.prReference = $self;
        gR                  : Association to many GoodsReceipts
                                  on gR.pr = $self;
}

type PRStatus : String enum {
    Draft;
    Approved;
    Submitted;
    Rejected;
}

entity PRLineItems {
    key ID          : UUID;
        pr          : Association to PurchaseRequisition;
        description : String;
        totalValue  : Decimal;
}

entity PurchaseOrder : managed {
    key ID           : UUID;
        poCode       : String   @assert.unique;
        vendor       : Association to Vendor;
        prReference  : Association to PurchaseRequisition;
        lineItems    : Composition of many POLineItems
                           on lineItems.purchaseOrder = $self;
        status       : POStatus;
        totalValue   : Decimal;
        approvalBy   : Association to Employee;
        deliveryDate : Date default current_date;
        prLine       : Association to PRLineItems;
}

type POStatus : String enum {
    Approved;
    Rejected;
    Delivered;
    Created;
};

entity POLineItems {
    key ID            : UUID;
        purchaseOrder : Association to PurchaseOrder;
        description   : String;
        quantity      : Integer;
        unitPrice     : Decimal;
        deliveryQty   : Integer;
        lineTotal     : Decimal = quantity * unitPrice;
}

entity GoodsReceipts {
    key ID            : UUID;
        grCode        : String  @assert.unique;
        purchaseOrder : Association to PurchaseOrder;
        receivedBy    : Association to Employee;
        receiptDate   : Date;
        lineReceipt   : Composition of many LineReceipt
                            on lineReceipt.goodReceipts = $self;
        status        : GRStatus default 'Pending';
        receivedQty   : Integer;
        unitPrice     : Decimal;
        totalCost     : Decimal = receivedQty * unitPrice;
        poLine        : Association to POLineItems;
        pr            : Association to PurchaseRequisition;
}

type GRStatus : String enum {
    Pending;
    Partial;
    Completed;
};

entity Employee {
    key ID          : UUID;
        empNo       : String   @assert.unique;
        name        : String;
        department  : String;
        designation : String;
}

entity LineReceipt {
    key ID           : UUID;
        orderQty     : Integer;
        receivedQty  : Integer;
        item         : String;
        damageCount  : Integer;
        goodReceipts : Association to GoodsReceipts;
}
