using {notify as n} from '../db/schema';
service AlertService{
    entity Customer as projection on n.Customer;
    action sendTestAlert(message : String) returns String;

}
