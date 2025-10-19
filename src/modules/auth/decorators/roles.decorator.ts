import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../../basics/enums/common.enums';

export const ROLES_KEY = 'roles';

export const Roles = (...roles: [UserRole, ...UserRole[]]) => SetMetadata(ROLES_KEY, roles);
