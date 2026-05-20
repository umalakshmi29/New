using ReceiptService as service from '../../srv/service';
annotate service.AprPurchaseRequisition with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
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
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'ID',
            Value : ID,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Department',
            Value : department,
        },
        {
            $Type : 'UI.DataField',
            Label : 'itemDescription',
            Value : itemDescription,
        },
        {
            $Type : 'UI.DataField',
            Label : 'quantity',
            Value : quantity,
        },
        {
            $Type : 'UI.DataField',
            Label : 'estimatedUnitCost',
            Value : estimatedUnitCost,
        },
    ],
        UI.SelectionFields           : [
        status,
        department,
        approverBy.name
    ],

    UI.HeaderInfo                : {
        TypeName      : Approver,
        TypeNamePlural: Approvers,
        Title         : {Value: approverBy.name},
        Description   : {Value: approverBy.designation}

    }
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