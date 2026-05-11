using {Books as b} from '../db/schema';
service BookService{
    @odata.draft.enabled
    entity Book as projection on b.Book actions{
        action Rating(rating: Integer)
    };
    action Approve(ID: String);
}