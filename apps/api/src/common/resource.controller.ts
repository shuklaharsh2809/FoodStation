import { Get } from '@nestjs/common';

export abstract class ResourceController {
  protected abstract readonly resource: string;

  @Get()
  list() {
    return {
      data: [],
      meta: {
        resource: this.resource,
        status: 'scaffolded',
      },
    };
  }
}
