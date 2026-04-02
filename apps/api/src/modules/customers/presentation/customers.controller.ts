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
import type { Request, Response } from 'express';

import { CustomerAuthService } from '@/modules/customers/application/customer-auth.service';
import { CustomersService } from '@/modules/customers/application/customers.service';
import { CUSTOMER_AUTH_COOKIE } from '@/modules/customers/domain/constants/customer-auth.constants';
import { CreateCustomerAddressDto } from '@/modules/customers/presentation/dto/create-customer-address.dto';
import { CustomerLoginDto } from '@/modules/customers/presentation/dto/customer-login.dto';
import { CustomerOtpRequestDto } from '@/modules/customers/presentation/dto/customer-otp-request.dto';
import { CustomerOtpVerifyDto } from '@/modules/customers/presentation/dto/customer-otp-verify.dto';
import { CustomerRegisterDto } from '@/modules/customers/presentation/dto/customer-register.dto';
import { CustomerAuthGuard } from '@/modules/customers/presentation/guards/customer-auth.guard';

type CustomerRequest = Request & {
  customerUser?: {
    id: string;
  };
};

@Controller('customers')
export class CustomersController {
  constructor(
    @Inject(CustomerAuthService)
    private readonly customerAuthService: CustomerAuthService,
    @Inject(CustomersService)
    private readonly customersService: CustomersService
  ) {}

  @HttpCode(200)
  @Post('auth/register')
  async register(@Body() dto: CustomerRegisterDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.customerAuthService.register(dto.fullName, dto.phoneNumber, dto.password);
    this.setCustomerCookie(response, result.token);

    return {
      user: result.user
    };
  }

  @HttpCode(200)
  @Post('auth/login')
  async login(@Body() dto: CustomerLoginDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.customerAuthService.login(dto.phoneNumber, dto.password);
    this.setCustomerCookie(response, result.token);

    return {
      user: result.user
    };
  }

  @HttpCode(200)
  @Post('auth/otp/request')
  requestOtp(@Body() dto: CustomerOtpRequestDto) {
    return this.customerAuthService.requestLoginOtp(dto.phoneNumber);
  }

  @HttpCode(200)
  @Post('auth/otp/verify')
  async verifyOtp(@Body() dto: CustomerOtpVerifyDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.customerAuthService.verifyLoginOtp(dto.phoneNumber, dto.code);
    this.setCustomerCookie(response, result.token);

    return {
      user: result.user
    };
  }

  @UseGuards(CustomerAuthGuard)
  @Get('auth/me')
  async me(@Req() request: CustomerRequest) {
    if (!request.customerUser) {
      throw new UnauthorizedException('Customer session is missing.');
    }

    return this.customersService.getProfile(request.customerUser.id);
  }

  @HttpCode(200)
  @Post('auth/logout')
  logout(@Res({ passthrough: true }) response: Response) {
    response.clearCookie(CUSTOMER_AUTH_COOKIE, {
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });

    return {
      success: true
    };
  }

  @UseGuards(CustomerAuthGuard)
  @Get('addresses')
  listAddresses(@Req() request: CustomerRequest) {
    if (!request.customerUser) {
      throw new UnauthorizedException('Customer session is missing.');
    }

    return this.customersService.listAddresses(request.customerUser.id);
  }

  @UseGuards(CustomerAuthGuard)
  @Post('addresses')
  createAddress(@Req() request: CustomerRequest, @Body() dto: CreateCustomerAddressDto) {
    if (!request.customerUser) {
      throw new UnauthorizedException('Customer session is missing.');
    }

    return this.customersService.addAddress(request.customerUser.id, dto);
  }

  @UseGuards(CustomerAuthGuard)
  @Get('orders')
  listOrders(@Req() request: CustomerRequest) {
    if (!request.customerUser) {
      throw new UnauthorizedException('Customer session is missing.');
    }

    return this.customersService.listOrders(request.customerUser.id);
  }

  private setCustomerCookie(response: Response, token: string) {
    response.cookie(CUSTOMER_AUTH_COOKIE, token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 30,
      path: '/',
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    });
  }
}
