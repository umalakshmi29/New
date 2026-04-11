using vehicle as v from '../db/schema';

service orderManagement{
    entity Vehicle as projection on v.Vehicle;
    function getTotalOrderValue(vehicleId:String) returns Integer;
    action approveVehicle(vehicleId:String) returns String;
    action notifyDealer(vehicleId:String) returns String;
    entity Orders as projection on v.Orders;
    entity Dealer as projection on v.Dealer;
}
