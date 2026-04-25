import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'delivery', version: '1' })
export class DeliveryController extends ResourceController {
  protected readonly resource = 'delivery';
}
