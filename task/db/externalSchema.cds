namespace sales;
using {API_SALES_CONTRACT_SRV as srv} from '../srv/external/API_SALES_CONTRACT_SRV';
entity A_SalesContract as projection on srv.A_SalesContract{
    SalesContract,
    SalesContractType,
    SalesContractDate,
    SalesContractApprovalReason
}