const cds=require('@sap/cds');
module.exports=cds.service.impl(function(){
    this.before('CREATE','Assessment',(req)=>{
        const {assessmentType, totalMarks}=req.data;
        const type=['test','mock'];
        if(!type.includes(req.data.assessmentType)){
            req.error(400,"Invalid Format");
        }
        if(req.data.totalMarks>100){
            req.error(400,"Invalid Mark");
        }
    })
    this.before('CREATE','Link',async(req)=>{
        const { Link } = this.entities;
        const {tr_traineeId,ass_assessmentId}=req.data;
        const query=await SELECT.from('Link').where({tr_traineeId,
                                                   ass_assessmentId});
        if(query){
            req.error(400,"Duplicate Entry")
        }                               
    })
})