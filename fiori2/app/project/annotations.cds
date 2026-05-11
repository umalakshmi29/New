using BookService as service from '../../srv/service';
annotate service.Book with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'ID',
                Value : ID,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Title',
                Value : title,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Price',
                Value : price,
            },
        ],
    },
    UI.FieldGroup #Two : {
        Data : [
              {
                $Type : 'UI.DataField',
                Label : 'Genre',
                Value : genre,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Language',
                Value : language,
            },
        ]
    },
    UI.FieldGroup #three : {
        Data : [
               {
                $Type : 'UI.DataField',
                Label : 'Status',
                Value : status,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Criticality',
                Value : criticality,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Rating',
                Value : rating,
            },
            {
                $Type : 'UI.DataField',
                Label : 'NumberOfCopies',
                Value : numberOfCopies,
            },
            ]
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
         {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet2',
            Label : 'About',
            Target: '@UI.FieldGroup#Two',
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet3',
            Label : 'Additional Information',
            Target: '@UI.FieldGroup#three',
        }
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'ID',
            Value : ID,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Title',
            Value : title,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Price',
            Value : price,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Genre',
            Value : genre,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Language',
            Value : language,
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action: 'BookService.Rating',
            Label : 'Rating',
            Inline: true
        },
        {

            $Type : 'UI.DataFieldForAction',
            Action: 'BookService.EntityContainer/Approve',
            Label : 'Approve',
        }
        
    ],

    // UI.Identification : [
    //     {
    //         $Type : 'UI.DataFieldForAction',
    //         action: 'BookService.EntityContainer/Approve',
    //         Label : 'Approve',
    //     },
    // ]
);

