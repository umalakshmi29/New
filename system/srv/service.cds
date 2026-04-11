namespace externalSrv;

using {db as s} from '../db/external';
using {API_SALES_CONTRACT_SRV as s4} from './external/API_SALES_CONTRACT_SRV';

service ExternalSrv{
    entity SalesContracts as projection on s4.A_SalesContract {
        SalesContract,
        SalesContractType,
        SalesContractDate,
        SalesContractApprovalReason
    };

    @cds.persistence.skip
    entity A_SalesContract as projection on s4.A_SalesContract;

    @cds.persistence.table
    entity SalesView as projection on s.SalesView;
    
    @cds.persistence.table
    entity Client as projection on s.Client;

}