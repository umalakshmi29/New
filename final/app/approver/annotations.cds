using ReceiptService as service from '../../srv/service';

annotate service.AprPurchaseRequisition with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'ID',
                Value: ID,
            },
            // {
            //     $Type : 'UI.DataField',
            //     Label : 'Product',
            //     Value : product,
            // },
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
                Label : 'Approve',
                Action: 'ReceiptService.ApprovePR',
            }
        ],
    },

    UI.Facets                    : [
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet1',
            Label : 'General Information',
            Target: '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet2',
            Label : 'Requester Information',
            Target: 'requester/@UI.FieldGroup#GeneratedGroup2',
        },
               {
            $Type : 'UI.ReferenceFacet',
            ID:'GG3',
            Label : 'Purchase Order',
            Target: 'poRef/@UI.FieldGroup#po'
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet3',
            Label : 'Vendor Information',
            Target: 'vendor/@UI.FieldGroup#vendor'
        },
        //         {
        //     $Type : 'UI.ReferenceFacet',
        //     ID    : 'GeneratedFacet5',
        //     Label : 'Chart',
        //     Target: 'vendor/@UI.Chart#ven'
        // }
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
            Label: 'Estimated Unit Cost',
            Value: estimatedUnitCost,
        },
    ],
    UI.SelectionFields           : [
        status,
        department,
        approvalBy.name
    ],

    UI.HeaderInfo                : {
        TypeName      : Approver,
        TypeNamePlural: Approvers,
        Title         : {Value: approvalBy.name},
        Description   : {Value: approvalBy.designation}

    }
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
    },
 


);

// annotate service.Vendor with @(
//     UI.Chart #ven : {
//     $Type : 'UI.ChartDefinitionType',

//     ChartType : #Donut,

//     Dimensions : [ category ],

//     Measures : [ rating ],

//     DimensionAttributes : [
//         {
//             Dimension : category,
//             Role : #Category
//         }
//     ],

//     MeasureAttributes : [
//         {
//             Measure : rating,
//             Role : #Axis1
//         }
//     ]
// },

// UI.PresentationVariant #ven : {
//     Visualizations : [
//         '@UI.Chart#ven'
//     ]
// },

// UI.SelectionPresentationVariant #ven : {
//     PresentationVariant : '@UI.PresentationVariant#ven'
// }
// );

annotate service.Employee with @(UI.FieldGroup #GeneratedGroup2: {
    $Type: 'UI.FieldGroupType',
    Data : [

        {
            $Type: 'UI.DataField',
            Label: 'Employee ID',
            Value: empNo
        },
        {
            $Type: 'UI.DataField',
            Label: 'Employee Name',
            Value: name
        },
        {
            $Type: 'UI.DataField',
            Label: 'Department',
            Value: department
        }

    ]
}, );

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
                $Type:'UI.DataFieldForAction',
                Label:'Approve',
                Action:'ReceiptService.EntityContainer/ApprovePO'
            },
             {
                $Type:'UI.DataFieldForAction',
                Label:'Reject',
                Action:'ReceiptService.EntityContainer/RejectPO'
            },
            
        ]
    },
);

annotate service.AprPurchaseRequisition with {
    approvalBy @Common.ValueList: {
        $Type         : 'Common.ValueListType',
        CollectionPath: 'Employee',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: approvalBy_ID,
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
