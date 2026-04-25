import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'payments', version: '1' })
export class PaymentsController extends ResourceController {
  protected readonly resource = 'payments';
}
