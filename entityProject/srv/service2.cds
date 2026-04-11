using transactional as t from '../db/schema2';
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