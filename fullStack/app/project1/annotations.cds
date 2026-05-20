using BookService as service from '../../srv/service';

annotate service.Book with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'ID',
                Value: ID
            },
            {
                $Type: 'UI.DataField',
                Label: 'Title',
                Value: title

            },
            {
                $Type      : 'UI.DataField',
                Label      : 'Status',
                Value      : status,
                Criticality: criticality
            },
            {
                $Type : 'UI.DataFieldForAnnotation',
                Target: '@UI.DataPoint#avail',
                Label : 'Availability'
            }
        ]
    },
 

    UI.FieldGroup #Two           : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'Stock',
                Value: stock,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Price',
                Value: price
            },
            {
                $Type: 'UI.DataField',
                Label: 'Date',
                Value: date
            },
            {
                $Type: 'UI.DataFieldForAnnotation',
                Label: 'Author',
                Target:'author/@Communication.Contact',
                ![@UI.PartOfPreview]: false
            }
        ]
    },

    UI.FieldGroup #three         : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'Language',
                Value: language
            },
            {
                $Type: 'UI.DataField',
                Label: 'Genre',
                Value: genre
            },
            {
                $Type : 'UI.DataFieldForAnnotation',
                Target: '@UI.DataPoint#Rating'
            },
            {
                Value: approved,
                Label: 'Approved'
            },
        ]
    },

    UI.DataPoint #Rating         : {
        Value        : rating,
        Visualization: #Rating
    },
    UI.DataPoint #avail          : {
        Value        : availability,
        TargetValue  : stock,
        Visualization: #Progress
    },

    UI.Facets                    : [
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet1',
            Label : 'General Information',
            Target: '@UI.FieldGroup#GeneratedGroup'
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet2',
            Label : 'Sales Information',
            Target: '@UI.FieldGroup#Two'
        },
        {
            $Type : 'UI.ReferenceFacet',
            ID    : 'GeneratedFacet3',
            Label : 'Additional Information',
            Target: '@UI.FieldGroup#three'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Order Details',
            Target: 'orders/@UI.LineItem'
        }
    ],
 

    UI.PresentationVariant       : {
        Visualizations: ['@UI.LineItem'],
        MaxItems      : 5
    },

    UI.LineItem                  : [
        {
            $Type             : 'UI.DataField',
            Label             : 'ID',
            Value             : ID,
            @HTML5.CssDefaults: {width: '100px'}

        },
        {
            $Type: 'UI.DataField',
            Label: 'Image',
            Value: imageUrl,
            // Url:imageUrl
        },
        {
            $Type             : 'UI.DataField',
            Label             : 'Title',
            Value             : title,
            @HTML5.CssDefaults: {width: '250px'}
        },
        {
            $Type             : 'UI.DataField',
            Label             : 'Stock',
            Value             : stock,
            ![@UI.Importance] : #High,
            @HTML5.CssDefaults: {width: '150px'}
        },
        {
            $Type             : 'UI.DataField',
            Label             : 'Status',
            Value             : status,
            Criticality       : criticality,
            @HTML5.CssDefaults: {width: '200px'}

        },
        {

            $Type             : 'UI.DataFieldForAnnotation',
            Target            : '@UI.DataPoint#Rating',
            Label             : 'Rating',
            @HTML5.CssDefaults: {width: '150px'}
        },

        {
            $Type            : 'UI.DataFieldForAction',
            Action           : 'BookService.EntityContainer/Approve',
            Label            : 'Publish',
            @UI.ConfirmAction: true

        },
        {
            $Type : 'UI.DataFieldForAction',
            Action: 'book.Rating',
            Label : 'Rating',
            Inline: true
        }
    ],

    UI.SelectionFields           : [
        title,
        status,
        author_ID
    ],

    UI.HeaderInfo                : {
        TypeName      : Book,
        TypeNamePlural: Books,
        ImageUrl      : imageUrl,
        Title         : {Value: title},
        Description   : {Value: author.name}

    },
    UI.FieldGroup #HeaderData    : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type      : 'UI.DataField',
                Value      : status,
                Label      : 'Status',
                Criticality: criticality
            },

            {
                $Type: 'UI.DataField',
                Value: stock,
                Label: 'Stock'
            }
        ]
    },
    UI.HeaderFacets              : [{
        $Type : 'UI.ReferenceFacet',
        Target: '@UI.FieldGroup#HeaderData'
    }]
);
annotate BookService.Author with @(
    Communication.Contact        : {
        fn   : name,
        photo: image,
        email: [{
            type   : #work,
            address: email
        }],
        adr  : [{
            type    : #work,
            code    : code,
            country : country,
            locality: city
        }],
        tel  : [{
            type: #work,
            uri : phoneNo
        }]
    },
);


annotate BookService.Order with @(
    UI.HeaderInfo         : {
        TypeName      : 'Order',
        TypeNamePlural: 'Orders',
        Title         : {Value: ID}
    },

    UI.Identification     : [{
        $Type: 'UI.DataField',
        Value: ID
    }],
    UI.LineItem           : [{
        $Type             : 'UI.DataField',
        Value             : ID,
        Label             : 'ID',
        @HTML5.CssDefaults: {width: '100px'}

    },


    // {
    //     $Type             : 'UI.DataField',
    //     Value             : customer.address,
    //     Label             : 'Address',
    //     @HTML5.CssDefaults: {width: '250px'}
    // }
    ],

    UI.Facets             : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'General Information',
            Target: '@UI.FieldGroup#sub'
        },
        // {
        //     $Type : 'UI.ReferenceFacet',
        //     Target: '@UI.FieldGroup#contact',
        //     Label : 'Contact'
        // }
    ],
    UI.FieldGroup #contact: {
        $Type: 'UI.FieldGroupType',
        Data : [{
            $Type             : 'UI.DataFieldForAnnotation',
            Target            : '@Communication.Contact',
            Label             : 'Contact Info',
            @HTML5.CssDefaults: {width: '250px'}
        }]
    },
    //  Communication.Contact : {
    //     fn   : customer.name,
    //     email: [
    //         {
    //             type:#work,
    //             address: customer.email
    //         }
    //     ],
    //     tel  : [
    //         {
    //             type : #work,
    //             uri: customer.phoneNo
    //         }
    //     ]
    // },
    UI.FieldGroup #sub    : {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Value: ID,
                Label: 'ID'
            },
            {
                $Type: 'UI.DataField',
                Value: customer.name,
                Label: 'Customer Name'
            },
            {
                $Type: 'UI.DataField',
                Value: customer.ID,
                Label: 'Customer ID'
            },

            {
                $Type: 'UI.DataField',
                Value: book.title,
                Label: 'Book Name'
            },
            {
                $Type: 'UI.DataField',
                Value: orderDate,
                Label: 'Order Date'
            }
        ]
    }
);

annotate service.Book with {
    title @(
        Common.Label    : 'Title',
        Common.ValueList: {
            $Type          : 'Common.ValueListType',
            CollectionPath : 'Book',
            SearchSupported: true,
            Parameters     : [{
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: title,
                ValueListProperty: 'title'
            }]
        }
    )
}

annotate service.Book with {
    author @(
        Common.Label    : 'Author',
        Common.ValueList: {
            $Type         : 'Common.ValueListType',
            CollectionPath: 'Author',
            Parameters    : [

            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'name'
            }]
        },

    )
};


annotate service.Book with {
    status @Common.Label: 'Status'
};


// annotate service.Book with @(
//     Common.SideEffects: {
//    SourceProperties:['ID'],
//         TargetProperties: ['status','criticality']
//     }
// );
// using BookService as service from '../../srv/service';
// annotate service.Book with @(
//     UI.FieldGroup #GeneratedGroup : {
//         $Type : 'UI.FieldGroupType',
//         Data : [
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'ID',
//                 Value : ID,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'title',
//                 Value : title,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'price',
//                 Value : price,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'genre',
//                 Value : genre,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'language',
//                 Value : language,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'date',
//                 Value : date,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'status',
//                 Value : status,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'criticality',
//                 Value : criticality,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'rating',
//                 Value : rating,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'author_ID',
//                 Value : author_ID,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'stock',
//                 Value : stock,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'availability',
//                 Value : availability,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'imageUrl',
//                 Value : imageUrl,
//             },
//             {
//                 $Type : 'UI.DataField',
//                 Label : 'approved',
//                 Value : approved,
//             },
//         ],
//     },
//     UI.Facets : [
//         {
//             $Type : 'UI.ReferenceFacet',
//             ID : 'GeneratedFacet1',
//             Label : 'General Information',
//             Target : '@UI.FieldGroup#GeneratedGroup',
//         },
//     ],
//     UI.LineItem : [
//         {
//             $Type : 'UI.DataField',
//             Label : 'ID',
//             Value : ID,
//         },
//         {
//             $Type : 'UI.DataField',
//             Label : 'title',
//             Value : title,
//         },
//         {
//             $Type : 'UI.DataField',
//             Label : 'price',
//             Value : price,
//         },
//         {
//             $Type : 'UI.DataField',
//             Label : 'genre',
//             Value : genre,
//         },
//         {
//             $Type : 'UI.DataField',
//             Label : 'language',
//             Value : language,
//         },
//     ],
// );

// annotate service.Book with {
//     author @Common.ValueList : {
//         $Type : 'Common.ValueListType',
//         CollectionPath : 'Author',
//         Parameters : [
//             {
//                 $Type : 'Common.ValueListParameterInOut',
//                 LocalDataProperty : author_ID,
//                 ValueListProperty : 'ID',
//             },
//             {
//                 $Type : 'Common.ValueListParameterDisplayOnly',
//                 ValueListProperty : 'name',
//             },
//             {
//                 $Type : 'Common.ValueListParameterDisplayOnly',
//                 ValueListProperty : 'email',
//             },
//             {
//                 $Type : 'Common.ValueListParameterDisplayOnly',
//                 ValueListProperty : 'phoneNo',
//             },
//             {
//                 $Type : 'Common.ValueListParameterDisplayOnly',
//                 ValueListProperty : 'country',
//             },
//         ],
//     }
// };

