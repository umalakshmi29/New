namespace OrderManagement;
entity Order{
    key ID: UUID;
    status: String enum{
        Draft;
        Approved;
        Rejected;
    };
}

// type status: String enum{
//   Draft;
// }
// entity Customer{
// Key ID:UUID;
// status: status;
// }


// type country: String enum{
//    India;
//    Japan;
// }
// entity Customers{
//   key ID:UUID;
//   address: country;
// }  // type



entity sample{
  key ID:String; 
  email: String @assert.format:'^[a-z0-9._]+@[a-z]+\.[a-z]{2,}$';
}