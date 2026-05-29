import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { IP_RESTRICTED_KEY } from '../../decorators/ip-restricted.decorator';

@Injectable()
export class IpWhitelistGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isIpRestricted = this.reflector.getAllAndOverride<boolean>(IP_RESTRICTED_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!isIpRestricted) {
      return true;
    }

    const isEnabled = process.env.ADMIN_IP_WHITELIST_ENABLED === 'true';
    if (!isEnabled) {
      return true;
    }

    const whitelist = (process.env.ADMIN_IP_WHITELIST || '')
      .split(',')
      .map((ip) => ip.trim())
      .filter(Boolean);

    if (whitelist.length === 0) {
      return true;
    }

    const ctx = GqlExecutionContext.create(context);
    const { req } = ctx.getContext();

    const clientIp = this.getClientIp(req);

    if (!whitelist.includes(clientIp)) {
      throw new ForbiddenException(
        `Доступ заборонено. Ваша IP-адреса (${clientIp}) не входить до списку дозволених.`,
      );
    }

    return true;
  }

  private getClientIp(req: any): string {
    const forwarded = req.headers['x-forwarded-for'];
    if (forwarded) {
      return forwarded.split(',')[0].trim();
    }
    return req.ip || req.connection?.remoteAddress || '';
  }
}
