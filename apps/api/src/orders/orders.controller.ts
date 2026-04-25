import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'orders', version: '1' })
export class OrdersController extends ResourceController {
  protected readonly resource = 'orders';
}
