using {vendor as v} from '../db/schema';
service VendorManagement{
    entity Vendor as projection on v.Vendor;
}