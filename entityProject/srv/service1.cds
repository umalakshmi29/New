using master as m from '../db/schema1';
service MasterService{ 
    @odata.draft.enabled
    entity Trainee as projection on m.Trainee;


    entity Trainer as projection on m.Trainer;
    function getTrainerSalary(trainerId:UUID) returns Integer;

    // function getTraineeCountsum() returns Integer;
    // action increaseSalary(trainerId:UUID, percentage:Integer);
    action increaseSalary(trainerId : UUID, percentage : Integer) returns Integer;
    entity Course as projection on m.Course;
    entity TrainerSkill as projection on m.TrainerSkill;
    entity CourseSkill as projection on m.CourseSkill;
    entity Skill as projection on m.Skill;
}