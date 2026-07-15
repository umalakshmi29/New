using ProcurementService as service from '../../srv/service';

annotate service.GoodsReceipts with @(
    UI.FieldGroup #goods: {
    $Type: 'UI.FieldGroupType',
    Data : [
        {
            $Type: 'UI.DataField',
            Label: 'Received Quantity',
            Value: receivedQty,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Received Date',
            Value: receiptDate
        },
        {
            $Type: 'UI.DataField',
            Label: 'Unit Price',
            Value: unitPrice
        },
        {
            $Type: 'UI.DataField',
            Label: 'Total Cost',
            Value: totalCost
        },
        {
            $Type:'UI.DataFieldForAction',
            Label : 'Confirm',
            Action: 'ProcurementService.EntityContainer/ConfirmReceipt',
            
        }
    ]
}
);
annotate service.Employee with @(UI.FieldGroup #emp: {
    $Type: 'UI.FieldGroupType',
    Data : [
        {
            $Type: 'UI.DataField',
            Label: 'Employee ID',
            Value: empNo,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Name',
            Value: name
        },
        {
            $Type: 'UI.DataField',
            Label: 'Department',
            Value: department
        },
        {
            $Type: 'UI.DataField',
            Label: 'Designation',
            Value: designation
        }
    ]
}

);

annotate service.PurchaseOrder with @(
    UI.FieldGroup #po : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'Purchase Order ID',
                Value: ID
            },
             {
                 $Type : 'UI.DataField',
                 Label :'Status',
                 Value : status
            },
            {
                $Type: 'UI.DataField',
                Label: 'Delivery Date',
                Value: deliveryDate
            },
            {
                $Type : 'UI.DataField',
                Label : 'Total Value',
                Value : totalValue
            },
                        {
                $Type:'UI.DataField',
                Label:'Delivery Quantity',
                Value: lineItems.deliveryQty
            },
            {
                $Type:'UI.DataFieldForAction',
                Label:'Create',
                Action:'ProcurementService.EntityContainer/CreatePO',
            },
            
        ]
    },
);

annotate service.Vendor with @(
    UI.FieldGroup #vendor: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'Vendor ID',
                Value: vendorCode,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Name',
                Value: name
            },
            {
                $Type: 'UI.DataField',
                Label: 'Category',
                Value: category
            },
            {
                $Type: 'UI.DataField',
                Label: 'E-mail',
                Value: email
            },
            {
                $Type : 'UI.DataFieldForAnnotation',
                Label : 'Rating',
                Target: '@UI.DataPoint#rate',
                // Value : rating
            },
            {
                $Type: 'UI.DataField',
                Label: 'Status',
                Value: Status

            }
        ]
    },
    UI.DataPoint #rate   : {
        Visualization: #Rating,
        Value        : rating
    }


);

annotate service.ReqPurchaseRequisition with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type      : 'UI.FieldGroupType',
        Data                          : [
            {
                $Type: 'UI.DataField',
                Label: 'ID',
                Value: ID,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Product',
                Value : product,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Quantity',
                Value: quantity,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Estimated Unit Cost',
                Value: estimatedUnitCost,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Status',
                Value: status,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Item Description',
                Value: itemDescription,
            },
            {
                $Type : 'UI.DataFieldForAction',
                Label : 'Submit',
                Action: 'ProcurementService.SubmitPR',
                // Criticality: criticality
            }
        ],


    },
    UI.Facets                    : [
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet1',
            Label : 'Status Information',
            Target: '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet3',
            Label : 'Approver Information',
            Target: 'approvalBy/@UI.FieldGroup#emp',
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet4',
            Label : 'Vendor Information',
            Target: 'vendor/@UI.FieldGroup#vendor'
        },
         {
            $Type : 'UI.ReferenceFacet',
            ID:'GG3',
            Label : 'Purchase Order',
            Target: 'poRef/@UI.FieldGroup#po'
        },
               {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet5',
            Label : 'Goods Information',
            Target: 'gR/@UI.FieldGroup#goods'
        }

    ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: ID,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Department',
            Value: department,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Item Description',
            Value: itemDescription,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Quantity',
            Value: quantity,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Estimated Cost (Unit)',
            Value: estimatedUnitCost,
        },
    ],
    UI.SelectionFields           : [
        status,
        department,
        requester.name
    ],

    UI.HeaderInfo                : {
        TypeName      : Requester,
        TypeNamePlural: Requesters,
        Title         : {Value: requester.name},
        Description   : {Value: requester.designation}

    }
);

annotate service.ReqPurchaseRequisition with {
    requester @Common.ValueList: {
        $Type         : 'Common.ValueListType',
        CollectionPath: 'Employee',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: requester_ID,
                ValueListProperty: 'ID',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'empNo',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'name',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'department',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'designation',
            },
        ],
    }
};


