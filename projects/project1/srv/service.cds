namespace training_management.srv;
using training_management as tm from '../db/schema';
service service{
    entity Trainer as projection on tm.Trainer;
    // entity Course as projection on tm.Course;
    // // entity TrainerSkill as projection on tm.TrainerSkill;
    // entity CourseSkill as projection on tm.CourseSkill;
    // entity Skill as projection on tm.Skill;
    // // entity Batch as projection on tm.Batch;
    // entity Trainee as projection on tm.Trainee;
    // entity Assessment as projection on tm.Assessment;
    // entity Link as projection on tm.Link;
    // entity Result as projection on tm.Result;
    // entity Certificate as projection on tm.Certificate;
    // entity Payment as projection on tm.Payment;
    // entity Feedback as projection on tm.Feedback;
    // entity Schedule as projection on tm.Schedule;
}