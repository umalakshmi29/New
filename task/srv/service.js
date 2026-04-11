const cds = require('@sap/cds');
// const { SELECT, UPDATE } = require('@sap/cds/lib/ql/cds-ql');
module.exports = cds.service.impl(function(){
    const {Vehicle, Dealer, Orders} = this.entities;
    this.on('approveVehicle',async(req)=>{
       const {vehicleId} = req.data;
       if(!vehicleId){
        req.error(400,'Invalid Vehicle ID');
       }
       console.log(vehicleId);
       const vehicle = await SELECT.one.from(Vehicle)
                                            .where({vehicleId});
        console.log(vehicle);
       if(!vehicle){
        req.error(404,'Vehicle not found');
       }
       const update = await UPDATE(Vehicle)
                                   .set({status:"Approved"})
                                   .where({vehicleId});
        await this.emit('notifyDealer',{vehicleId});
        return {
            message :` The Vehicle ${vehicleId} Successfully Approved and notified the Dealer` 
        }
    });

    this.on('notifyDealer',async(req)=>{
       const {vehicleId} = req.data;
       if(!vehicleId){
        req.error(400,'Invalid Vehicle ID');
       }
       console.log(vehicleId);
       const vehicle = await SELECT.one.from(Vehicle)
                                            .columns('dealer.dealerName')
                                            .where({vehicleId});
       if(!vehicle){
        req.error(404,'Vehicle not found');
       }
    //    const dealer = await SELECT.one.from(Dealer).
    //                         where({dealerId: vehicle.dealer_dealerId });
    //     console.log(dealer);
    //     if(!dealer) {
    //       req.error(404, "Dealer not found");
    //    }
        return {
            message :`Notification send to the Dealer `
        };
    });

    this.on('getTotalOrderValue', async(req)=>{
        const {vehicleId} = req.data;
        if(!vehicleId){
            req.error(400,"Invalid Vehicle ID");
        }
        const vehicle = await SELECT.one.from(Vehicle)
                                        .where({vehicleId});
        if(!vehicle){
            req.error(404,"Vehicle not found");
        }
        const orders= await SELECT.from(Orders)
                                  .where({vehicle_vehicleId: vehicleId});
        let totalValue = 0;
        for (const o of orders) {
           totalValue += o.quantity * vehicle.price;
        }
        return totalValue;
    })


    this.before('CREATE','Vehicle',async(req)=>{
        const {dealer_dealerId, price}= req.data;
        const random = Math.floor(1000 + Math.random() * 9000);
        if(!dealer_dealerId){
            req.error(400, "Dealer Not Found");
        }
        const dealer = await SELECT.one.from(Dealer)
                                      .columns('dealerId','state')
                                      .where({dealerId: dealer_dealerId});
        if(!dealer){
            req.error(404, "Dealer Not Found");
        }
        console.log(dealer);
        const state = dealer.state;
        if(!state){
          req.error(400,"Dealer state missing");
       }
        req.data.vehicleId = `${state}-${random}`;
        const tax={
            TN:7,
            KA:9,
            KL:6,
            DL:11
        };
        const fixedTax = tax[state];
        req.data.price = price + (price * fixedTax)/100;
    })
});