namespace Books;
entity Book {
    key ID: String;
    title: String;
    price: Decimal;
    genre: String;
    language: String;
    status: String enum {
        PUBLISHED;
        UNPUBLISHED;
    } default 'UNPUBLISHED';
    virtual criticality : Integer;
    rating : Integer;
    author: Association to Author;
    numberOfCopies: Integer;
}

entity Author{
    key ID: String;
    name: String;
    age:Integer;
    address: String;
}