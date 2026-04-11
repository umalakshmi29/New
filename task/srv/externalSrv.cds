namespace salesSrv.srv;

using {sales as s} from '../db/externalSchema';
using { API_SALES_CONTRACT_SRV as srv} from './external/API_SALES_CONTRACT_SRV';

service External{
    entity SalesContract as projection on s.A_SalesContract;
    entity A_SalesContract as projection on srv.A_SalesContract;
}

