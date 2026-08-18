namespace vendor;
// using {managed} from '@sap/cds/common';
entity Vendor{
    key ID:UUID;
    vendorCode: String;
    name: String;
    city: String;
    status:String enum{
        Active;
        Inactive;
    }
    address: String;
    phoneNo: String;
    rating: Integer;
    registerDate: Date;
    currency: String;
    paymentTerms: String;
    email: String;
}