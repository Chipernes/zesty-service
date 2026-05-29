import { SetMetadata } from '@nestjs/common';

export const IP_RESTRICTED_KEY = 'ipRestricted';
export const IpRestricted = () => SetMetadata(IP_RESTRICTED_KEY, true);
