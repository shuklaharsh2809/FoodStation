import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'carts', version: '1' })
export class CartsController extends ResourceController {
  protected readonly resource = 'carts';
}
