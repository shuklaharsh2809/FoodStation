import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'restaurants', version: '1' })
export class RestaurantsController extends ResourceController {
  protected readonly resource = 'restaurants';
}
