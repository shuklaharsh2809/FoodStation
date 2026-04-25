import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'addresses', version: '1' })
export class AddressesController extends ResourceController {
  protected readonly resource = 'addresses';
}
