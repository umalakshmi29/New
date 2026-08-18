const cds= require("@sap/cds");
const { SELECT } = require("@sap/cds/lib/ql/cds-ql");
module.exports = cds.service.impl(async function(){
   const {Vehicle} = this.entities;
   this.on('summary',async(req)=>{
        const vehicles = await SELECT.from(Vehicle);
        const total = vehicles.length;
        const available = vehicles.filter(
            v => v.status === "Available"
        ).length;
        const assigned = vehicles.filter(
            v => v.status === "Assigned"
        ).length;
        const maintenance = vehicles.filter(
            v => v.status === "Maintenance"
        ).length;
        return [
            `Total Vehicles: ${total}`,
            `Available Vehicles: ${available}`,
            `Assigned Vehicles: ${assigned}`,
            `Maintenance Vehicles: ${maintenance}`
        ];

   })
});