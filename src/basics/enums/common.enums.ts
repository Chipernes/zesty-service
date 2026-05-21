import { registerEnumType } from '@nestjs/graphql';

// ============ Salary & Accounting Enums ============

export enum SalaryType {
  HOURLY = 'Hourly',
  MONTHLY = 'Monthly',
  SHIFT_BASED = 'Shift Based',
}

registerEnumType(SalaryType, {
  name: 'SalaryType',
});

export enum ExpenseCategory {
  RENT = 'Rent',
  UTILITIES = 'Utilities',
  INGREDIENTS = 'Ingredients',
  MARKETING = 'Marketing',
  EQUIPMENT_MAINTENANCE = 'Equipment Maintenance',
  SALARIES = 'Salaries',
  OTHER = 'Other',
}

registerEnumType(ExpenseCategory, {
  name: 'ExpenseCategory',
});

export enum IncomeCategory {
  SALES = 'Sales',
  CATERING = 'Catering',
  EVENTS = 'Events',
  OTHER = 'Other',
}

registerEnumType(IncomeCategory, {
  name: 'IncomeCategory',
});

export enum PaymentStatus {
  PENDING = 'Pending',
  PAID = 'Paid',
  CANCELLED = 'Cancelled',
}

registerEnumType(PaymentStatus, {
  name: 'PaymentStatus',
});

// ============ Staff Enums ============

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
  BARTENDER = 'Bartender',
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

export enum TableSection {
  MAIN_HALL = 'Main Hall',
  TERRACE = 'Terrace',
  VIP = 'VIP',
  BAR = 'Bar',
}

registerEnumType(TableSection, {
  name: 'TableSection',
});

export enum TableStatus {
  AVAILABLE = 'Available',
  RESERVED = 'Reserved',
  OCCUPIED = 'Occupied',
  OUT_OF_SERVICE = 'Out of Service',
}

registerEnumType(TableStatus, {
  name: 'TableStatus',
});

export enum ReceiptPaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  ONLINE = 'Online',
}

registerEnumType(ReceiptPaymentMethod, {
  name: 'ReceiptPaymentMethod',
});

export enum ReceiptStatus {
  PAID = 'Paid',
  UNPAID = 'Unpaid',
  CANCELLED = 'Cancelled',
  REFUNDED = 'Refunded',
}

registerEnumType(ReceiptStatus, {
  name: 'ReceiptStatus',
});

export enum IngredientUnit {
  GRAM = 'g',
  KILOGRAM = 'kg',
  MILLILITER = 'ml',
  LITER = 'l',
  PIECE = 'pcs',
}

registerEnumType(IngredientUnit, {
  name: 'IngredientUnit',
});

export enum DishStatus {
  AVAILABLE = 'Available',
  OUT_OF_STOCK = 'Out of Stock',
  SEASONAL = 'Seasonal',
  ARCHIVED = 'Archived',
  COMING_SOON = 'Coming Soon',
  SPECIAL = 'Special',
  HIDDEN = 'Hidden',
}

registerEnumType(DishStatus, {
  name: 'DishStatus',
});

export enum OrderStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Pprogress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

registerEnumType(OrderStatus, {
  name: 'OrderStatus',
});

export enum OrderPaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  MIXED = 'Mixed',
}

registerEnumType(OrderPaymentMethod, {
  name: 'OrderPaymentMethod',
});

export enum OrderDishStatus {
  PENDING = 'Pending',
  COOKING = 'Cooking',
  READY = 'Ready',
  SERVED = 'Served',
  CANCELLED = 'Cancelled',
}

registerEnumType(OrderDishStatus, {
  name: 'OrderDishStatus',
});

export enum OrderDishSource {
  WAITER = 'WAITER',
  BAR = 'BAR',
}

registerEnumType(OrderDishSource, {
  name: 'OrderDishSource',
});

export enum UserRole {
  GUEST = 'GUEST',
  SERVICE = 'SERVICE',
  COOK = 'COOK',
  BAR = 'BAR',
  ADMINISTRATION = 'ADMINISTRATION',
  ADMIN = 'ADMIN',
}

registerEnumType(UserRole, { name: 'UserRole' });
