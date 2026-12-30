import { Body, Controller, Module, Post } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ApiTags } from '@nestjs/swagger';
import type { DemoAuthResponse } from '@esgantall/types';
import { IsOptional, IsString } from 'class-validator';

class DemoAuthDto {
  @IsOptional()
  @IsString()
  displayName?: string;
}

@ApiTags('auth')
@Controller('auth')
class AuthController {
  constructor(private readonly jwt: JwtService) {}

  @Post('demo')
  createDemoSession(@Body() body: DemoAuthDto): DemoAuthResponse {
    const workspaceId = `ws-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const displayName = body.displayName?.trim() || 'Guest Engineer';
    const token = this.jwt.sign({ sub: workspaceId, name: displayName, role: 'demo' });
    return {
      token,
      workspaceId,
      displayName,
      expiresInSeconds: 60 * 60 * 24,
      mode: 'live',
    };
  }
}

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'esgantall-local-dev-secret',
        signOptions: { expiresIn: '24h' },
      }),
    }),
  ],
  controllers: [AuthController],
  exports: [JwtModule],
})
export class AuthModule {}
