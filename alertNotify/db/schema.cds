namespace notify;

entity Customer {
  key ID           : UUID;
      orderNumber  : String(20);
      customerName : String(100);
      amount       : Decimal(10,2);
      status       : String(20) default 'NEW';
}