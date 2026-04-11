namespace vehicle;


entity Dealer{
    key dealerId: UUID;
    dealerName: String;
    phone:String;
    state: String;
    vehicle: Association to many Vehicle on vehicle.dealer=$self
}
entity Vehicle{
    key vehicleId: String;
    brand: String;
    price: Decimal(10,2);
    dealer: Association to Dealer;
    status: String default 'Pending';
    orders: Composition of many Orders on orders.vehicle=$self;
}

entity Orders{
    key orderId: UUID;
    quantity: Integer;
    vehicle: Association to Vehicle;
}


