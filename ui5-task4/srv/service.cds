using {vehicle as v} from '../db/schema';
service VehicleManagement{
    entity Vehicle as projection on v.Vehicle;
    function summary() returns Array of String;
}