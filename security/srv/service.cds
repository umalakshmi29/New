using {security as s} from '../db/schema';
service MyService {
   entity Book 
  @(restrict: [
    {
        grant:'READ',
        to:'User'
    },
    {
        grant:['READ','CREATE','DELETE','UPDATE'],
        to:'Admin'
    }
   ]) 
   as projection on s.Book;
}