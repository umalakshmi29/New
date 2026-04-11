namespace db;
// using {API_SALES_CONTRACT_SRV as s4} from '../srv/external/API_SALES_CONTRACT_SRV';

entity SalesContract {
    key SalesContract : String;
    SalesContractType : String;
    SalesContractDate : Date;
    SalesContractApprovalReason : String;
}

   entity SalesView {
        key SalesContract : String;
        SalesContractType : String;
        SalesContractDate : Date;
        SalesContractApprovalReason : String;
        // client : Association to Client;
        client_ID : String;
        client : Association to Client on client.ID = $self.client_ID;
    }
    entity Client{
      key ID: String;
      name: String;
      email: String;
      sales : Association to many SalesView
          on sales.client = $self;
   }



















// namespace sales;
// using {API_SALES_CONTRACT_SRV as srv} from '../srv/external/API_SALES_CONTRACT_SRV';

// entity A_SalesContract as projection on srv.A_SalesContract{
//     SalesContract,
//     SalesContractType,
//     SalesContractDate,
//     SalesContractApprovalReason
// }

