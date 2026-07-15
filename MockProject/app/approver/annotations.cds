using ReceiptService as service from '../../srv/service';

annotate service.AprPurchaseRequisition with @(
     Aggregation.ApplySupported                : {
 
        Transformations       : [
            'aggregate',
            'topcount',
            'bottomcount',
            'identity',
            'concat',
            'groupby',
            'filter',
            'expand',
            'search'
        ],
 
        Rollup                : #None,
 
        PropertyRestrictions  : true,
 
        GroupableProperties   : [
            MovementType,
            Status
        ],
 
        AggregatableProperties: [{Property: Quantity}]
    },
    
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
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
            Target: 'poRef/@UI.LineItem#po'
        },
        // {
        //     $Type : 'UI.ReferenceFacet',
        //     ID    : 'GeneratedFacet3',
        //     Label : 'Vendor Information',
        //     Target: 'vendor/@UI.FieldGroup#vendor'
        // },
                {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet5',
            Label : 'Chart',
            Target: 'vendor/@UI.Chart#VendorChart'
        }
    ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: prCode,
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
        {
             $Type: 'UI.DataField',
            Label: 'Status',
            Value: status,
            Criticality: criticality
        }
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

    },
   
);



annotate service.POLineItems with @(
  UI.FieldGroup #poline : {
    $Type:'UI.FieldGroupType',
    Data :[
        {
              $Type: 'UI.DataField',
              Label: 'ID',
              Value: ID
        }
    ]
  }
);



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
);

annotate service.AprPurchaseRequisition with actions{
    ApprovePR @Common.SideEffects : {
      TargetProperties : ['status','criticality']
    }
}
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
