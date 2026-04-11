using master as m from '../db/schema';
using transactional as t from '../db/schema1';
service MasterService{ 
    entity Trainee as projection on m.Trainee;     
    entity Trainer as projection on m.Trainer;
    entity Course as projection on m.Course;
    entity TrainerSkill as projection on m.TrainerSkill;
    entity CourseSkill as projection on m.CourseSkill;
    entity Skill as projection on m.Skill;
}
service TransactionalService{
    entity Batch as projection on t.Batch;
    entity Assessment as projection on t.Assessment;
    entity Link as projection on t.Link;
    entity Result as projection on t.Result;
    entity Certificate as projection on t.Certificate;
    entity Payment as projection on t.Payment;
    entity Feedback as projection on t.Feedback;
    entity Schedule as projection on t.Schedule;
}

