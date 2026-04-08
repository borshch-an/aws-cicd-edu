import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello AWS and CI/CD';
  }

  getEnv(): string {
    return process.env.MY_VAR || 'My variable';
  }
}
