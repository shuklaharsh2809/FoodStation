import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'menus', version: '1' })
export class MenusController extends ResourceController {
  protected readonly resource = 'menus';
}
