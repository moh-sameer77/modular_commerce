import { compare } from 'bcryptjs';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import jwt from 'jsonwebtoken';

import type { AdminUser } from '@/modules/auth/domain/entities/admin-user.entity';
import { ADMIN_USER_REPOSITORY, type AdminUserRepository } from '@/modules/auth/domain/repositories/admin-user.repository';

type AdminTokenPayload = {
  sub: string;
};

@Injectable()
export class AuthService {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly adminUserRepository: AdminUserRepository
  ) {}

  async login(email: string, password: string): Promise<{ token: string; user: AdminUser }> {
    const user = await this.adminUserRepository.findByEmail(email);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid admin credentials.');
    }

    const passwordMatches = await compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid admin credentials.');
    }

    return {
      token: jwt.sign({ sub: user.id } satisfies AdminTokenPayload, this.getJwtSecret(), {
        expiresIn: '7d'
      }),
      user: {
        displayName: user.displayName,
        email: user.email,
        id: user.id,
        permissions: user.permissions,
        roles: user.roles
      }
    };
  }

  async verifyToken(token: string): Promise<AdminUser> {
    try {
      const payload = jwt.verify(token, this.getJwtSecret()) as AdminTokenPayload;
      const user = await this.adminUserRepository.findById(payload.sub);

      if (!user) {
        throw new UnauthorizedException('Admin session is invalid.');
      }

      return user;
    } catch {
      throw new UnauthorizedException('Admin session is invalid.');
    }
  }

  private getJwtSecret() {
    return process.env.AUTH_JWT_SECRET ?? 'change-me-locally';
  }
}
