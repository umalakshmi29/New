const cds=require('@sap/cds');
const { SELECT, UPDATE } = require('@sap/cds/lib/ql/cds-ql');
module.exports=cds.service.impl(function(){
    const {Trainer, Skill, Trainee} = this.entities;
    this.before('CREATE','Trainee',async(req)=>{
        const {email, phone}=req.data;
        if(!req.data.email.includes('@')){
            req.error(400,"Invalid Mail Format");
        }
        if(req.data.phone.length!=10){
            req.error(400,"Invalid Phone Number");
        }

        const existEmail=await SELECT.one.from('Trainee').where({email});
        if(existEmail){
            req.error(400,"This Mail ID Already Exists")
        }
        const existPhone=await SELECT.one.from('Trainee').where({phone});
        if(existPhone){
            req.error(400,"This Phone Number Already Exists")
        }
    })

    this.before('UPDATE','Trainee',async(req)=>{
        const {email, phone}=req.data;
        if(!req.data.email.includes('@')){
            req.error(400,"Invalid Mail Format");
        }
        if(req.data.phone.length!=10){
            req.error(400,"Invalid Phone Number");
        }
    })

    this.before('CREATE','Trainer',async(req)=>{
        const {email, phoneNo, salary}=req.data;
        if(!req.data.email.includes('@')){
            req.error(400,"Invalid Mail Format");
        }
        if(req.data.phoneNo.length!==10){
            req.error(400,"Invalid Phone Number");
        }
        if(req.data.salary<=1000){
            req.error(400,"Invalid Salary amount")
        }
        const existEmail=await SELECT.one.from('Trainer').where({email});
        if(existEmail){
            req.error(400,"This Mail ID Already Exists")
        }
        const existPhone=await SELECT.one.from('Trainer').where({phoneNo});
        if(existPhone){
            req.error(400,"This Phone Number Already Exists")
        }
    })

    this.before(['CREATE','UPDATE'],'Skill',async(req)=>{
        const {category} = this.entities;
        const catSkill = ['DEVELOPMENT','TESTING','PRODUCTION'];
        if(!catSkill.includes(req.data.category)){
            req.error(400,"The field is invalid")
        }
    })
    this.on('matchSkill',async()=>{
        
    })
    this.on('getTrainerSalary', async (req) => {
        console.log(this.name);
        
        const {trainerId} =req.data
        const result = await SELECT.one
                                   .from(Trainer)
                                   .columns('salary')
                                   .where({trainerId});

        console.log(result);
        return result.salary;
    });

   this.on('increaseSalary',async(req)=>{
      const {trainerId, percentage} =req.data;
      const trainer = await SELECT.one.from(Trainer)
                                      .where({trainerId});
      const newSalary = trainer.salary+(trainer.salary * percentage)/100;
      const update = await UPDATE(Trainer)
                               .set({salary:newSalary})
                               .where({trainerId});
      console.log(trainer);
      return newSalary; 
   })
});



