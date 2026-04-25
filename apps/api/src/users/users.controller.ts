import { Controller } from '@nestjs/common';
import { ResourceController } from '../common/resource.controller';

@Controller({ path: 'users', version: '1' })
export class UsersController extends ResourceController {
  protected readonly resource = 'users';
}
