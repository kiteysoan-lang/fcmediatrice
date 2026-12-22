export type Role = 'ADMIN' | 'EDITOR' | 'COACH' | 'PARENT'

const permissions: Record<Role, string[]> = {
  ADMIN: ['*'],
  EDITOR: ['articles:*', 'media:*', 'matches:read'],
  COACH: ['players:*', 'matches:*', 'applications:read'],
  PARENT: ['profile:read', 'applications:own'],
}

export function can(role: Role, permission: string) {
  return permissions[role].includes('*') || permissions[role].includes(permission)
}
