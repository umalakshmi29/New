using task from '../db/schema';
service LocalizationSrv{
    // @odata.draft.enabled
    entity Book @(restrict: [
    {
        grant:'READ',
        to:'User'
    },
    {
        grant:['READ','CREATE','DELETE','UPDATE'],
        to:'Admin'
    }
   ]) as projection on task.Book;
// actions{
//         action publish();
//     }
    entity Author as projection on task.Author;
    entity BookTexts as projection on task.Book.texts;
    function getAllData() returns array of String;
    // action publish();
}
annotate LocalizationSrv.Book with @title:'{i18n>title}';