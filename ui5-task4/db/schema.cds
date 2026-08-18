namespace vehicle;
entity Vehicle{
    key ID:UUID;
    vehicleNo:String;
    state: String;
    price:Decimal;
    tax:Decimal;
    newPrice:Decimal;
    registerDate:Date;
    status: String enum{
        Available;
        Assigned;
        Maintenance
    };
    year:Integer;
    mileage:Decimal;
    brand:String;
}