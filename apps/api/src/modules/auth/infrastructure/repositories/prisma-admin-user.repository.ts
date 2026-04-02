import { Inject, Injectable } from '@nestjs/common';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type { AdminUser, AdminUserWithPassword } from '@/modules/auth/domain/entities/admin-user.entity';
import type { AdminUserRepository } from '@/modules/auth/domain/repositories/admin-user.repository';

@Injectable()
export class PrismaAdminUserRepository implements AdminUserRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<AdminUserWithPassword | null> {
    const user = await this.prisma.user.findUnique({
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: {
                    permission: true
                  }
                }
              }
            }
          }
        }
      },
      where: {
        email
      }
    });

    if (!user) {
      return null;
    }

    return this.mapUser(user, true);
  }

  async findById(id: string): Promise<AdminUser | null> {
    const user = await this.prisma.user.findUnique({
      include: {
        userRoles: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: {
                    permission: true
                  }
                }
              }
            }
          }
        }
      },
      where: {
        id
      }
    });

    if (!user || !user.isActive) {
      return null;
    }

    return this.mapUser(user, false);
  }

  private mapUser(
    user: {
      displayName: string;
      email: string;
      id: string;
      isActive: boolean;
      passwordHash: string;
      userRoles: Array<{
        role: {
          name: string;
          rolePermissions: Array<{
            permission: {
              key: string;
            };
          }>;
        };
      }>;
    },
    includePassword: true
  ): AdminUserWithPassword;
  private mapUser(
    user: {
      displayName: string;
      email: string;
      id: string;
      isActive: boolean;
      passwordHash: string;
      userRoles: Array<{
        role: {
          name: string;
          rolePermissions: Array<{
            permission: {
              key: string;
            };
          }>;
        };
      }>;
    },
    includePassword: false
  ): AdminUser;
  private mapUser(
    user: {
      displayName: string;
      email: string;
      id: string;
      isActive: boolean;
      passwordHash: string;
      userRoles: Array<{
        role: {
          name: string;
          rolePermissions: Array<{
            permission: {
              key: string;
            };
          }>;
        };
      }>;
    },
    includePassword: boolean
  ): AdminUser | AdminUserWithPassword {
    const roles = user.userRoles.map((entry) => entry.role.name);
    const permissions = [...new Set(user.userRoles.flatMap((entry) => entry.role.rolePermissions.map((rp) => rp.permission.key)))];
    const baseUser = {
      displayName: user.displayName,
      email: user.email,
      id: user.id,
      permissions,
      roles
    };

    if (includePassword) {
      return {
        ...baseUser,
        isActive: user.isActive,
        passwordHash: user.passwordHash
      };
    }

    return baseUser;
  }
}
