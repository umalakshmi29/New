namespace Books;
entity Book {
    key ID: String;
    title: String;
    price: Decimal(5,2);
    genre: String;
    language: String;
    date: Timestamp @UI.DateTimeStyle: 'medium';
    status: String enum {
        PUBLISHED;
        UNPUBLISHED;
    } default 'UNPUBLISHED';
    virtual criticality : Integer;
    rating : Decimal(2,1) default 0;
    author: Association to Author;
    stock: Integer;
    availability: Integer;
    imageUrl : String @UI.IsImageURL: true;
    orders:Association to many Order on orders.book=$self;
    approved:Boolean default false;
}
entity Author{
    key ID: String;
    name: String;
    email:String;
    phoneNo:String;
    country: String;
    city:String;
    code:String;
    image: String @UI.IsImageURL:true;
}
entity Order{
    key ID: String;
    orderDate: Timestamp @UI.DateTimeStyle: 'medium';
    customer: Association to Customer;
    book: Association to Book;
}
entity Customer{
    Key ID:String;
    name:String;
    email:String;
    phoneNo:String;
    address:String;
    orders:Association to many Order on orders.customer=$self;

}