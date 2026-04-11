namespace master;
using {transactional.Batch,
       transactional.Certificate,
       transactional.Link,
       transactional.Enrollment,
       transactional.Result
       } from './schema2';

entity Trainer
{
    key trainerId: UUID;
    name : String;
    email : String;
    phoneNo : String;
    experience : Integer;
    salary: Integer;
    trainerSkills:Association to many TrainerSkill on trainerSkills.trainers=$self;
    batches: Association to many Batch on batches.trainers=$self;
}

entity Course
{
    key courseId: UUID;
    courseName : String;
    description : String;
    duration : Integer;
    level : String;
    courseSkills: Association to many CourseSkill on courseSkills.courses=$self;
    batches: Association to many Batch on batches.courses=$self;
    certificates: Association to many Certificate on certificates.courses = $self;    
}

entity Trainee
{
    key traineeId: UUID;
    name : String;
    email : String;
    phone: String;
    qualification : String;
    assessment: Association to many Link on assessment.tr=$self;
    enrollments: Association to many Enrollment on enrollments.trainee=$self;
    results: Association to many Result on results.trainee=$self;
}

entity Skill
{
    key skillId: UUID;
    skillName: String;
    description : String;
    category : String enum{
        DEVELOPMENT;
        TESTING;
        PRODUCTION;
    };
    trainerSkills: Association to many TrainerSkill on trainerSkills.skills=$self;
    courseSkills: Association to many CourseSkill on courseSkills.skills=$self;
}

entity TrainerSkill
{
    key trainerSkillID: UUID;
    trainers : Association to Trainer;
    skills : Association to Skill;
    proficiency : String;
    skillExperiences : Integer;
}

entity CourseSkill
{
    key courseSkillId: UUID;
    courses: Association to Course;
    skills : Association to Skill;
    prerequisite : String;
    weightage : Integer;
}