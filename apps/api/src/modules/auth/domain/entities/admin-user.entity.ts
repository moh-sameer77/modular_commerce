export type AdminUser = {
  displayName: string;
  email: string;
  id: string;
  permissions: string[];
  roles: string[];
};

export type AdminUserWithPassword = AdminUser & {
  isActive: boolean;
  passwordHash: string;
};
