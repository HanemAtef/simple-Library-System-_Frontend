
export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

export const isAdmin = (role) => role === ROLES.ADMIN;
export const isUser = (role) => role === ROLES.USER;