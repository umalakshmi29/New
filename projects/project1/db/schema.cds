namespace training_management;

entity Trainer
{
    key trainerId: UUID;
    name : String;
    email : String;
    phoneNo : String;
    experience : Integer;
    // trainerSkills:Association to many TrainerSkill on trainerSkills.trainers=$self;
    // batches: Association to many Batch on batches.trainers=$self;
}

// entity Course
// {
//     key courseId: UUID;
//     courseName : String;
//     description : String;
//     duration : Integer;
//     level : String;
//     courseSkills: Association to many CourseSkill on courseSkills.courses=$self;
//     // batches: Association to many Batch on batches.courses=$self;
//     certificates: Association to many Certificate on certificates.courses = $self;    
// }

// entity Trainee
// {
//     key traineeId: UUID;
//     name : String;
//     email : String;
//     phone: String;
//     qualification : String;
//     assessment: Association to many Link on assessment.tr=$self;
//     enrollments: Association to many Enrollment on enrollments.trainee=$self;
//     results: Association to many Result;
// }

// entity Link
// {
//     key tr:Association to Trainee;
//     key ass:Association to Assessment;
// }

// entity Assessment
// {
//   key assessmentId: UUID;
//   assessmentType:String;
//   totalMarks:Integer;
//   trainee: Association to many Link on trainee.ass=$self;
//   results: Composition of many Result on results.assessment=$self;
// }
// entity Skill
// {
//     key skillId: UUID;
//     skillName: String;
//     description : String;
//     category : String;
//     // trainerSkills: Association to many TrainerSkill on trainerSkills.skills=$self;
//     courseSkills: Association to many CourseSkill on courseSkills.skills=$self;
// }

// // entity TrainerSkill
// // {
// //     key trainerSkillID: UUID;
// //     trainers : Association to Trainer;
// //     skills : Association to Skill;
// //     proficiency : String;
// //     skillExperiences : Integer;
// // }

// entity CourseSkill
// {
//     key courseSkillId: UUID;
//     courses: Association to Course;
//     skills : Association to Skill;
//     prerequisite : String;
//     weightage : Integer;
// }



// // entity Batch
// // {
// //     key batchId: UUID;
// //     batchName: String;
// //     startDate: Date;
// //     endDate: Date;
// //     mode : String;
// //     trainers: Association to Trainer;
// //     courses: Association  to Course;
// //     enrollments: Composition of many Enrollment on enrollments.batches=$self;
// //     schedules : Composition of many Schedule on schedules.batches=$self;
// //     feedbacks: Association to many Feedback on feedbacks.batches=$self;
// //     payments: Association to many Payment on payments.batches=$self;
// // }

// entity Enrollment{
//     key enrollmentId: UUID;
//     trainee : Association to Trainee;
//     // batches: Association to Batch;
//     enrollmentDate: Date;
//     status: String;
//     attendances: Composition of many Attendance on attendances.enrollments=$self;
// }

// entity Schedule{
//     key scheduleId: UUID;
//     // batches : Association to Batch;
//     sessionDate	:Date;
//     startTime: Timestamp;
//     endTime:Date;
//     topic:String
// }

// entity Attendance{
//     key attendanceId: UUID;
//     enrollments: Association to Enrollment;
//     sessionDate: Date;
//     status:String;
//     remarks:String;
// }

// entity Result{
//     key resultId: UUID;
//     assessment: Association to Assessment;
//     trainee: Association to Trainee;
//     score:Integer;
//     resultStatus:String;
// }

// entity Certificate{
//     key certificateId: UUID;
//     trainee: Association to Trainee;
//     courses: Association to Course;
//     issueDate:Date;
//     duration: Integer; 
// }

// entity Feedback{
//     key feedbackId: UUID;
//     trainee: Association to Trainee;
//     // batches: Association to Batch;
//     rating:Integer;
//     comments:String;
// }

// entity Payment{
//     key paymentId:UUID;
//     trainee: Association to Trainee;
//     // batches: Association to Batch;
//     amount:Decimal;
//     paymentDate:Date;
//     status:String;
// }