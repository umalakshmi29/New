const cds=require('@sap/cds');
const { SELECT } = require('@sap/cds/lib/ql/cds-ql');
module.exports=cds.service.impl(function(){
    const {Trainee}=this.entities;

    this.before('CREATE','Trainee',async(req)=>{
        const {email, phoneNo, salary}=req.data;
        if(!req.data.email.includes('@')){
            req.error(400,'Invalid Email Format');
        }
        if(req.data.phoneNo.length!=10){
            req.error(400,"Invalid Phone Number");
        }
        if(req.data.salary==0){
            req.error(400,"Invalid Salary Detail")
        }
        const exist=await SELECT.from('Trainee').where({email});
        if(exist){
            req.error("Please enter valid Mail ID")
        }
    })

    this.on('resetAll',async(req)=>{
        await DELETE.from('Trainee');
        return "All the records got deleted";
    });
    
    this.on('CREATE',Trainee,async(req,next)=>{
        console.log("On overrides");
        const result= await next();
        return result;
    });

    this.after('CREATE', Trainee, (data,req)=>{
        console.log("After Created");
        console.log(data.name);
    });

    this.before('READ',Trainee,(req)=>{
        console.log("Before Reading the Data");
    })

    this.on('READ',Trainee,(req,next)=>{
        console.log("On Read Overrides");
        return next();
    })
    this.after('READ',Trainee,(data,req)=>{
        console.log("After Read",data.name);
    })

    //Update
    this.before('UPDATE',Trainee,(req)=>{
        if(req.data.phone.length!==10){
            req.error(400,'The phone number is not a valid number');
        }
    });

    this.on('UPDATE',Trainee,(req,next)=>{
        console.log("On Update Overrides");
        return next();
    });

    this.after('UPDATE',Trainee,(data,req)=>{
        console.log("Update After Operation");
    })
    

     this.before('DELETE', Trainee, async (req) => {
        console.log("Before DELETE");

        const trainee = await SELECT.one.from(Trainee).where({ traineeId: req.data.traineeId });

        if (trainee.phone.length==10) {
            req.error(400, "Cannot delete valid number");
        }
    });

    this.on('DELETE', Trainee, async (req, next) => {
        console.log("ON DELETE");
        return next();
    });

    this.after('DELETE', Trainee, async (data, req) => {
        console.log("After DELETE");
    });

});



module.exports=cds.service.impl(function(){
    this.on('READ','Trainee',(req)=>{
        return [{name:'helo',email:'anu@gmail.com'}];
    })
})

module.exports=cds.service.impl(function(){
    this.after('READ','Trainer',(data)=>{
        data.forEach(t=>{
            t.name="Arun";
        })
    })
})