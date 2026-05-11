using LocalizationSrv as service from '../../srv/service';

annotate service.Book with @(
    UI.HeaderInfo: {
        TypeName:'Book',
        TypeNamePlural:'Books'

});
annotate service.Book with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'ID',
                Value: ID,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Title',
                Value: title,
            },

            {
                $Type: 'UI.DataField',
                Label: 'Status',
                Value: status,
            },

            {
                $Type : 'UI.DataFieldForAction',
                Action: 'LocalizationSrv.publish',
                Label : '{i18n>Publish}',
                Inline: true,
            }
        ],
    },
    UI.Facets                    : [{
        $Type : 'UI.ReferenceFacet',
        ID    : 'GeneratedFacet1',
        Label : 'General Information',
        Target: '@UI.FieldGroup#GeneratedGroup',
    }, ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: ID,
        },
        {
            $Type: 'UI.DataField',
            Value: title,
        },
        {
            $Type: 'UI.DataField',
            Value: status,
            Label: '{i18n>Status}',
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action: 'LocalizationSrv.publish',
            Label : '{i18n>Publish}',
            Inline: true,
        },
    ],
);
