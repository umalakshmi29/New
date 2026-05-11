using { Books as b } from '../db/schema';

service BookService {

    @odata.draft.enabled
    entity Book as projection on b.Book actions {
        action Rating(rating: Decimal);
    };
    entity Author as projection on b.Author;
    entity Customer as projection on b.Customer;
    entity Order as projection on b.Order;      
    action Approve(ID: String);

}