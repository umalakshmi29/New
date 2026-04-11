namespace transactional;
using {master.Trainee,
       master.Trainer,
       master.Course
        } from './schema1';
        
entity Link
{
    key tr:Association to Trainee;
    key ass:Association to Assessment;
}

entity Assessment
{
  key assessmentId: UUID;
  assessmentType:String;
  totalMarks:Integer;
  trainee: Association to many Link on trainee.ass=$self;
  results: Composition of many Result on results.assessment=$self;
}



entity Batch
{
    key batchId: UUID;
    batchName: String;
    startDate: Date;
    endDate: Date;
    mode : String;
    trainers: Association to Trainer;
    courses: Association  to Course;
    enrollments: Composition of many Enrollment on enrollments.batches=$self;
    schedules : Composition of many Schedule on schedules.batches=$self;
    feedbacks: Association to many Feedback on feedbacks.batches=$self;
    payments: Association to many Payment on payments.batches=$self;
}

entity Enrollment{
    key enrollmentId: UUID;
    trainee : Association to Trainee;
    batches: Association to Batch;
    enrollmentDate: Date;
    status: String;
    attendances: Composition of many Attendance on attendances.enrollments=$self;
}

entity Schedule{
    key scheduleId: UUID;
    batches : Association to Batch;
    sessionDate	:Date;
    startTime: Timestamp;
    endTime:Date;
    topic:String
}

entity Attendance{
    key attendanceId: UUID;
    enrollments: Association to Enrollment;
    sessionDate: Date;
    status:String;
    remarks:String;
}

entity Result{
    key resultId: UUID;
    assessment: Association to Assessment;
    trainee: Association to Trainee;
    score:Integer;
    resultStatus:String;
}

entity Certificate{
    key certificateId: UUID;
    trainee: Association to Trainee;
    courses: Association to Course;
    issueDate:Date;
    duration: Integer; 
}

entity Feedback{
    key feedbackId: UUID;
    trainee: Association to Trainee;
    batches: Association to Batch;
    rating:Integer;
    comments:String;
}

entity Payment{
    key paymentId:UUID;
    trainee: Association to Trainee;
    batches: Association to Batch;
    amount:Decimal;
    paymentDate:Date;
    status:String;
}