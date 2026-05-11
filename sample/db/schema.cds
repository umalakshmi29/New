namespace task;
entity Book{
    key ID:String;
    title: localized String @title:'{i18n>title}' ;
    status: String enum{
        Published;
        Unpublished;
    } default 'Unpublished';
    author: Association to many Author on author.book=$self;
}


entity Author{
    key ID: String;
    name:String;
    book: Association to Book;
}

