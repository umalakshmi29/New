const cds = require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');
module.exports = cds.service.impl(async function(){
    const {Book} = this.entities;
    this.before('DELETE',Book,async(req)=>{
        const bundle = cds.i18n.bundle4(req);
        console.log(bundle);
        return req.error(400,bundle.at('errorMsg'))
    });
    this.on('getAllData', async(req)=>{
        const active = await SELECT.from(Book);
        console.log(active);
        const draft = await SELECT.from('getAllData.Book.Texts');
        console.log(draft);
        const result = [...active,...draft];
        return result;
    })
    this.on('publish',async(req)=>{
        const {ID} = req.params[0];
        return await UPDATE('task.Book').set({status: 'Published'}).where({ID});
    })
})