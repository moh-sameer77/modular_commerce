import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards
} from '@nestjs/common';
import type { Response } from 'express';
import type { Request } from 'express';

import { AuthService } from '@/modules/auth/application/auth.service';
import { ADMIN_AUTH_COOKIE } from '@/modules/auth/domain/constants/admin-auth.constants';
import { AdminLoginDto } from '@/modules/auth/presentation/dto/admin-login.dto';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AuthService)
    private readonly authService: AuthService
  ) {}

  @HttpCode(200)
  @Post('admin/login')
  async login(@Body() dto: AdminLoginDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.authService.login(dto.email, dto.password);

    response.cookie(ADMIN_AUTH_COOKIE, result.token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });

    return {
      user: result.user
    };
  }

  @UseGuards(AdminAuthGuard)
  @Get('admin/me')
  async me(@Req() request: Request) {
    const token = request.cookies?.[ADMIN_AUTH_COOKIE] as string | undefined;
    if (!token) {
      throw new UnauthorizedException('Admin session is missing.');
    }

    return this.authService.verifyToken(token);
  }

  @HttpCode(200)
  @Post('admin/logout')
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(ADMIN_AUTH_COOKIE, {
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });

    return {
      success: true
    };
  }
}
