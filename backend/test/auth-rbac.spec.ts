import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionsGuard } from '../src/common/guards/permissions.guard';

describe('PermissionsGuard (RBAC)', () => {
  const createMockContext = (user: unknown) =>
    ({
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
    }) as never;

  it('allows Super Admin regardless of permission list', () => {
    const reflector = {
      getAllAndOverride: () => ['billing.approve', 'audit-logs.read'],
    } as unknown as Reflector;
    const guard = new PermissionsGuard(reflector);
    const allowed = guard.canActivate(
      createMockContext({ sub: '1', roles: ['Super Admin'], permissions: [] }),
    );
    expect(allowed).toBe(true);
  });

  it('blocks user missing required permission', () => {
    const reflector = {
      getAllAndOverride: () => ['patients.delete'],
    } as unknown as Reflector;
    const guard = new PermissionsGuard(reflector);
    expect(() =>
      guard.canActivate(
        createMockContext({
          sub: '2',
          roles: ['Receptionist'],
          permissions: ['patients.read', 'patients.create'],
        }),
      ),
    ).toThrow(ForbiddenException);
  });

  it('allows user with exact matching permissions', () => {
    const reflector = {
      getAllAndOverride: () => ['patients.read', 'patients.create'],
    } as unknown as Reflector;
    const guard = new PermissionsGuard(reflector);
    const allowed = guard.canActivate(
      createMockContext({
        sub: '2',
        roles: ['Receptionist'],
        permissions: ['patients.read', 'patients.create'],
      }),
    );
    expect(allowed).toBe(true);
  });
});
