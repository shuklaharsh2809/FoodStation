import { Controller, UseGuards } from '@nestjs/common';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ResourceController } from '../common/resource.controller';

@UseGuards(RolesGuard)
@Roles('ADMIN')
@Controller({ path: 'admin', version: '1' })
export class AdminController extends ResourceController {
  protected readonly resource = 'admin';
}
