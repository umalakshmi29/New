using OrderManagement as om from '../db/schema';
service Order{
    entity Order as projection on om.Order;
    action Approval(ID:UUID);
    entity sample as projection on om.sample;
}