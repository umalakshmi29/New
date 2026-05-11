using demo from '../db/schema';

service AlertService {
  entity Products as projection on demo.Products;
  // action sendEmailAlert();
}