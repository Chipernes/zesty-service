import { registerEnumType } from '@nestjs/graphql';

export enum StaffGender {
  MALE = 'Male',
  FEMALE = 'Female',
}

registerEnumType(StaffGender, {
  name: 'Gender',
});

export enum StaffPosition {
  COOK = 'Cook',
  WAITER = 'Waiter',
  ADMIN = 'Admin',
}

registerEnumType(StaffPosition, {
  name: 'StaffPosition',
});

export enum StaffStatus {
  ACTIVE = 'Active',
  OUT_OF_OFFICE = 'Out of Office',
  SUSPENDED = 'Suspended',
  TERMINATED = 'Terminated',
}

registerEnumType(StaffStatus, {
  name: 'StaffStatus',
});
