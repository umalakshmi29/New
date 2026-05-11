const cds = require('@sap/cds');
// const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');
module.exports = cds.service.impl(async function () {
    const { Book } = this.entities;
    this.on('Approve', async (req, data) => {
        console.log("approve action");

        const { ID } = req.data;
        console.log(ID);

        await UPDATE('Book').set({ status: 'PUBLISHED' }).where({ ID });
    })
    this.before(['CREATE','UPDATE'],'Book',async(req)=>{
        const {ID, status, stock}= req.data;
        if(status==='UNPUBLISHED')
           req.data.availability=stock;
    })

    this.after('READ', 'Book', (data) => {
        data.forEach(item => {
            if (item.status === 'PUBLISHED') item.criticality = 3;
            else if (item.status === 'UNPUBLISHED') item.criticality = 1;
        });
    });
    this.on('Rating',async(req, data)=>{
        const {ID} = req.params[0];
        const {rating} = req.data; 
        if(rating <=5)
         return await UPDATE('Book').set({rating}).where({ID});
        else 
          req.error(400,"Invalid value");
    })
});