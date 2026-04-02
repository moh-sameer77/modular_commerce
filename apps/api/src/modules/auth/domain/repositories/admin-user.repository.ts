import type { AdminUser, AdminUserWithPassword } from '@/modules/auth/domain/entities/admin-user.entity';

export const ADMIN_USER_REPOSITORY = Symbol('ADMIN_USER_REPOSITORY');

export interface AdminUserRepository {
  findByEmail(email: string): Promise<AdminUserWithPassword | null>;
  findById(id: string): Promise<AdminUser | null>;
}
