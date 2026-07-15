using ProcurementService as service from '../../srv/service';

annotate service.GoodsReceipts with @(
    UI.LineItem #goods: [
       {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: ID
        },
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
);
annotate service.Employee with 
    @(
    UI.FieldGroup #emp: {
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
    UI.LineItem #po : [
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
                $Type: 'UI.DataFieldForAnnotation',
                Label: 'Contact',
                Target: '@Communication.Contact'
            },
            {
                $Type : 'UI.DataFieldForAnnotation',
                Label : 'Rating',
                Target: '@UI.DataPoint#rate',
            },
            {
                $Type: 'UI.DataField',
                Label: 'Status',
                Value: Status,
                Criticality:criticality

            }
        ]
    },
    UI.DataPoint #rate   : {
        Visualization: #Rating,
        Value        : rating
    }
   , 
      Communication.Contact        : {
        fn   : name,
        // photo: image,
        email: [{
            type   : #work,
            address: email
        }],
        adr  : [{
            type    : #work,
            code    : pincode,
            country : address
                    }],
        tel  : [{
            type: #work,
            uri : phoneNo
        }]
    }

);
// annotate service.Vendor with @(
 
// );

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
                Criticality: criticality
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
            },
           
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
            ID    : 'GeneratedFacet6',
            Label : 'Requester Information',
            Target: 'requester/@UI.FieldGroup#empReq'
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
            Target: 'poRef/@UI.LineItem#po'
        },
               {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet5',
            Label : 'Goods Information',
            Target: 'gR/@UI.LineItem#goods'
        }

    ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: prCode,
            @HTML5.CssDefaults: {width: '100px'}

        },
        {
            $Type: 'UI.DataField',
            Label: 'Item Description',
            Value: itemDescription,
            @HTML5.CssDefaults: {width: '300px'}

        },
        {
            $Type: 'UI.DataField',
            Label: 'Quantity',
            Value: quantity,
            @HTML5.CssDefaults: {width: '150px'}

        },
        {
            $Type: 'UI.DataField',
            Label: 'Estimated Cost (Unit)',
            Value: estimatedUnitCost,
            @HTML5.CssDefaults: {width: '200px'}

        },
        {
            $Type: 'UI.DataField',
            Label :'Status',
            Value: status,
            Criticality:criticality,
            @HTML5.CssDefaults: {width: '170px'}

        },
         {
                $Type: 'UI.DataFieldForAction',
                Label:'Message',
                Action:'ProcurementService.message'
        }
    ],
    UI.SelectionFields           : [
        status,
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
    status @(
        Common.Label : 'Status',
        Common.ValueListWithFixedValues : true
    );
};



annotate service.Employee with @(
     UI.FieldGroup #empReq: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'Requester ID',
                Value: empNo,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Name',
                Value: name
            }
            ]
    });

annotate service.ReqPurchaseRequisition with actions{
    SubmitPR @Common.SideEffects : {
            TargetProperties: ['status','criticality']
        }
}
 
annotate service.PurchaseOrder with @(
      Common.SideEffects : {
        TargetEntities:['/ProcurementService.EntityContainer/CreatePO']
    }
);
   



annotate service.Vendor with {
    vendorCode @(
        Common.Text : vendorCode,
        Common.ValueList : {
            $Type : 'Common.ValueListType',
            CollectionPath : 'Vendor',
            Parameters : [
                {
                    $Type : 'Common.ValueListParameterInOut',
                    LocalDataProperty : Status_ID,
                    ValueListProperty : 'ID'
                },
                {
                    $Type : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty : 'status'
                },
                  {
                    $Type : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty : 'name'
                }
            ]
        },

        // Common.TextArrangement : #TextOnly,
        Common.Label : 'Vendor',
    );
   
};


