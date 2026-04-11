const cds=require('@sap/cds');
module.exports=cds.service.impl(function(){
    this.before('CREATE','Trainer',(req)=>{
     if(!req.data.email.includes('@')){
            req.error(400,'Invalid Email Format')
       }   
     });
});

