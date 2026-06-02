/* eslint-disable no-console */
import { connect, connection, Types } from 'mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

// ============ Enums ============
enum StaffGender {
  MALE = 'Male',
  FEMALE = 'Female',
}

enum StaffPosition {
  COOK = 'Cook',
  WAITER = 'Waiter',
  BARTENDER = 'Bartender',
  ADMIN = 'Admin',
}

enum StaffStatus {
  ACTIVE = 'Active',
  OUT_OF_OFFICE = 'Out of Office',
  SUSPENDED = 'Suspended',
  TERMINATED = 'Terminated',
}

enum SalaryType {
  HOURLY = 'Hourly',
  MONTHLY = 'Monthly',
  SHIFT_BASED = 'Shift Based',
}

enum TableSection {
  MAIN_HALL = 'Main Hall',
  TERRACE = 'Terrace',
  VIP = 'VIP',
  BAR = 'Bar',
}

enum TableStatus {
  AVAILABLE = 'Available',
  RESERVED = 'Reserved',
  OCCUPIED = 'Occupied',
  OUT_OF_SERVICE = 'Out of Service',
}

enum DishStatus {
  AVAILABLE = 'Available',
  OUT_OF_STOCK = 'Out of Stock',
  SEASONAL = 'Seasonal',
}

enum IngredientUnit {
  GRAM = 'g',
  KILOGRAM = 'kg',
  MILLILITER = 'ml',
  LITER = 'l',
  PIECE = 'pcs',
}

enum OrderStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Pprogress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

enum OrderPaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  MIXED = 'Mixed',
}

enum OrderDishStatus {
  PENDING = 'Pending',
  COOKING = 'Cooking',
  READY = 'Ready',
  SERVED = 'Served',
}

enum ExpenseCategory {
  RENT = 'Rent',
  UTILITIES = 'Utilities',
  INGREDIENTS = 'Ingredients',
  MARKETING = 'Marketing',
  EQUIPMENT_MAINTENANCE = 'Equipment Maintenance',
  SALARIES = 'Salaries',
  OTHER = 'Other',
}

enum IncomeCategory {
  SALES = 'Sales',
  CATERING = 'Catering',
  EVENTS = 'Events',
  OTHER = 'Other',
}

enum PaymentStatus {
  PENDING = 'Pending',
  PAID = 'Paid',
  CANCELLED = 'Cancelled',
}

enum ReceiptPaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  ONLINE = 'Online',
}

enum ReceiptStatus {
  PAID = 'Paid',
  UNPAID = 'Unpaid',
}

// ============ Helpers ============
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;
const randomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randomDate = (start: Date, end: Date) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

// ============ Data Templates ============
const ukrainianFirstNamesMale = ['Олександр', 'Дмитро', 'Андрій', 'Максим', 'Іван', 'Михайло', 'Сергій', 'Володимир', 'Артем', 'Назар'];
const ukrainianFirstNamesFemale = ['Олена', 'Наталія', 'Марія', 'Анна', 'Юлія', 'Катерина', 'Тетяна', 'Ірина', 'Софія', 'Вікторія'];
const ukrainianLastNames = ['Шевченко', 'Коваленко', 'Бондаренко', 'Ткаченко', 'Кравченко', 'Олійник', 'Мельник', 'Савченко', 'Петренко', 'Лисенко', 'Марченко', 'Гончаренко', 'Руденко', 'Павленко', 'Карпенко'];
const ukrainianAddresses = [
  'вул. Хрещатик, 15', 'вул. Велика Васильківська, 23', 'вул. Саксаганського, 45',
  'вул. Богдана Хмельницького, 12', 'вул. Золотоворітська, 8', 'просп. Перемоги, 56',
  'вул. Січових Стрільців, 34', 'вул. Антоновича, 67', 'вул. Льва Толстого, 22',
  'вул. Пушкінська, 19', 'вул. Городецького, 5', 'вул. Прорізна, 11',
];
const bankNames = ['ПриватБанк', 'Monobank', 'ПУМБ', 'Ощадбанк', 'Укрсиббанк', 'А-Банк'];

const menuTypes = [
  { title: 'Сніданки', type: 'breakfast' },
  { title: 'Обіди', type: 'lunch' },
  { title: 'Вечеря', type: 'dinner' },
  { title: 'Десерти', type: 'dessert' },
  { title: 'Напої', type: 'drinks' },
  { title: 'Салати', type: 'salads' },
  { title: 'Супи', type: 'soups' },
  { title: 'Основні страви', type: 'main' },
];

const dishesData = [
  // Сніданки
  { title: 'Яєчня з беконом', menu: 'breakfast', price: 145, description: 'Класична яєчня з хрустким беконом', weight: 250, calories: 420, preparationTime: 10, allergens: ['Яйця'], photo: 'yaichnya-z-bekonom' },
  { title: 'Омлет з овочами', menu: 'breakfast', price: 125, description: 'Пишний омлет з сезонними овочами', weight: 280, calories: 350, preparationTime: 12, allergens: ['Яйця', 'Молоко'], photo: 'omlet-z-ovochamy' },
  { title: 'Сирники з джемом', menu: 'breakfast', price: 135, description: 'Домашні сирники з ягідним джемом', weight: 200, calories: 380, preparationTime: 15, allergens: ['Молоко', 'Яйця', 'Глютен'], photo: 'syrnyky-z-dzhemom' },
  { title: 'Вівсянка з фруктами', menu: 'breakfast', price: 95, description: 'Вівсяна каша зі свіжими фруктами', weight: 300, calories: 280, preparationTime: 8, allergens: ['Глютен', 'Молоко'], photo: 'vivsyanka-z-fruktamy' },
  { title: 'Тости з авокадо', menu: 'breakfast', price: 165, description: 'Хрусткі тости з авокадо та яйцем пашот', weight: 220, calories: 320, preparationTime: 10, allergens: ['Глютен', 'Яйця'], photo: 'tosty-z-avokado' },
  // Салати
  { title: 'Цезар з куркою', menu: 'salads', price: 195, description: 'Класичний салат Цезар з курячим філе', weight: 320, calories: 450, preparationTime: 15, allergens: ['Яйця', 'Молоко', 'Глютен'], photo: 'tsezar-z-kurkoyu' },
  { title: 'Грецький салат', menu: 'salads', price: 165, description: 'Свіжі овочі з сиром фета', weight: 280, calories: 220, preparationTime: 10, allergens: ['Молоко'], photo: 'hretskyi-salat' },
  { title: 'Салат з тунцем', menu: 'salads', price: 215, description: 'Мікс салатів з тунцем та оливками', weight: 300, calories: 340, preparationTime: 12, allergens: ['Риба', 'Яйця'], photo: 'salat-z-tuntsem' },
  { title: 'Вітамінний салат', menu: 'salads', price: 125, description: 'Свіжі сезонні овочі з олією', weight: 250, calories: 150, preparationTime: 8, allergens: [], photo: 'vitaminnyi-salat' },
  // Супи
  { title: 'Борщ український', menu: 'soups', price: 145, description: 'Традиційний борщ з пампушками', weight: 400, calories: 380, preparationTime: 20, allergens: ['Глютен'], photo: 'borshch-ukrainskyi' },
  { title: 'Крем-суп грибний', menu: 'soups', price: 135, description: 'Ніжний крем-суп з білих грибів', weight: 350, calories: 290, preparationTime: 18, allergens: ['Молоко'], photo: 'krem-sup-hrybnyi' },
  { title: 'Солянка м\'ясна', menu: 'soups', price: 165, description: 'Насичена солянка з м\'ясним асорті', weight: 380, calories: 420, preparationTime: 15, allergens: [], photo: 'solyanka-myasna' },
  { title: 'Курячий бульйон', menu: 'soups', price: 95, description: 'Легкий курячий бульйон з локшиною', weight: 350, calories: 180, preparationTime: 10, allergens: ['Глютен'], photo: 'kuryachyi-bulyon' },
  // Основні страви
  { title: 'Стейк Рібай', menu: 'main', price: 485, description: 'Соковитий стейк середньої прожарки', weight: 350, calories: 680, preparationTime: 25, allergens: [], photo: 'steik-ribai' },
  { title: 'Лосось на грилі', menu: 'main', price: 395, description: 'Філе лосося з овочами гриль', weight: 320, calories: 520, preparationTime: 20, allergens: ['Риба'], photo: 'losos-na-hryli' },
  { title: 'Курка по-київськи', menu: 'main', price: 245, description: 'Класична котлета по-київськи', weight: 280, calories: 580, preparationTime: 25, allergens: ['Яйця', 'Глютен', 'Молоко'], photo: 'kurka-po-kyivsky' },
  { title: 'Свинячі реберця BBQ', menu: 'main', price: 345, description: 'Томлені реберця в соусі BBQ', weight: 450, calories: 720, preparationTime: 35, allergens: [], photo: 'svynyachi-rebertsia-bbq' },
  { title: 'Паста Карбонара', menu: 'main', price: 195, description: 'Італійська паста з беконом та пармезаном', weight: 350, calories: 620, preparationTime: 18, allergens: ['Глютен', 'Яйця', 'Молоко'], photo: 'pasta-karbonara' },
  { title: 'Рататуй', menu: 'main', price: 175, description: 'Запечені овочі по-провансальськи', weight: 320, calories: 280, preparationTime: 30, allergens: [], photo: 'ratatui' },
  { title: 'Качина грудка', menu: 'main', price: 425, description: 'Качина грудка з ягідним соусом', weight: 300, calories: 540, preparationTime: 28, allergens: [], photo: 'kachyna-hrudka' },
  { title: 'Шашлик зі свинини', menu: 'main', price: 285, description: 'Маринований шашлик з овочами', weight: 380, calories: 560, preparationTime: 25, allergens: [], photo: 'shashlyk-zi-svynyny' },
  // Десерти
  { title: 'Тірамісу', menu: 'dessert', price: 145, description: 'Італійський десерт з маскарпоне', weight: 180, calories: 450, preparationTime: 5, allergens: ['Яйця', 'Молоко', 'Глютен'], photo: 'tiramisu' },
  { title: 'Чізкейк Нью-Йорк', menu: 'dessert', price: 155, description: 'Класичний американський чізкейк', weight: 200, calories: 520, preparationTime: 5, allergens: ['Яйця', 'Молоко', 'Глютен'], photo: 'chizkejk-new-york' },
  { title: 'Наполеон', menu: 'dessert', price: 125, description: 'Шаруватий торт з заварним кремом', weight: 180, calories: 480, preparationTime: 5, allergens: ['Яйця', 'Молоко', 'Глютен'], photo: 'napoleon' },
  { title: 'Панна Котта', menu: 'dessert', price: 115, description: 'Італійський вершковий десерт', weight: 150, calories: 320, preparationTime: 5, allergens: ['Молоко'], photo: 'panna-kotta' },
  { title: 'Шоколадний фондан', menu: 'dessert', price: 165, description: 'Теплий шоколадний кекс з рідкою серединкою', weight: 160, calories: 480, preparationTime: 12, allergens: ['Яйця', 'Молоко', 'Глютен'], photo: 'shokoladnyi-fondan' },
  // Напої
  { title: 'Капучіно', menu: 'drinks', price: 65, description: 'Класичний капучіно', weight: 250, calories: 120, preparationTime: 3, allergens: ['Молоко'], photo: 'kapuchino' },
  { title: 'Латте', menu: 'drinks', price: 75, description: 'Кава латте з молоком', weight: 300, calories: 150, preparationTime: 3, allergens: ['Молоко'], photo: 'latte' },
  { title: 'Американо', menu: 'drinks', price: 55, description: 'Класичний американо', weight: 200, calories: 10, preparationTime: 2, allergens: [], photo: 'amerikano' },
  { title: 'Свіжий сік', menu: 'drinks', price: 85, description: 'Свіжовичавлений сік на вибір', weight: 300, calories: 130, preparationTime: 5, allergens: [], photo: 'svizhyi-sik' },
  { title: 'Чай', menu: 'drinks', price: 45, description: 'Чай на вибір', weight: 300, calories: 5, preparationTime: 3, allergens: [], photo: 'chai' },
  { title: 'Лимонад домашній', menu: 'drinks', price: 75, description: 'Освіжаючий домашній лимонад', weight: 350, calories: 90, preparationTime: 5, allergens: [], photo: 'lymonad-domashnii' },
  { title: 'Смузі ягідний', menu: 'drinks', price: 95, description: 'Смузі з лісових ягід', weight: 350, calories: 180, preparationTime: 5, allergens: ['Молоко'], photo: 'smuzi-yahidnyi' },
];

const ingredientsData = [
  // М'ясо та риба (дорогі продукти)
  { title: 'Яловичина (рібай)', unit: IngredientUnit.KILOGRAM, stock: 25, minStockLevel: 10, costPerUnit: 450, isAllergic: false },
  { title: 'Свинина', unit: IngredientUnit.KILOGRAM, stock: 30, minStockLevel: 12, costPerUnit: 180, isAllergic: false },
  { title: 'Куряче філе', unit: IngredientUnit.KILOGRAM, stock: 40, minStockLevel: 15, costPerUnit: 120, isAllergic: false },
  { title: 'Бекон', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 280, isAllergic: false },
  { title: 'Лосось', unit: IngredientUnit.KILOGRAM, stock: 12, minStockLevel: 5, costPerUnit: 520, isAllergic: true },
  { title: 'Тунець', unit: IngredientUnit.KILOGRAM, stock: 8, minStockLevel: 3, costPerUnit: 480, isAllergic: true },
  { title: 'Качина грудка', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 380, isAllergic: false },
  // Молочні продукти
  { title: 'Молоко', unit: IngredientUnit.LITER, stock: 50, minStockLevel: 20, costPerUnit: 32, isAllergic: true },
  { title: 'Вершки 33%', unit: IngredientUnit.LITER, stock: 20, minStockLevel: 8, costPerUnit: 95, isAllergic: true },
  { title: 'Сир Фета', unit: IngredientUnit.KILOGRAM, stock: 8, minStockLevel: 3, costPerUnit: 280, isAllergic: true },
  { title: 'Пармезан', unit: IngredientUnit.KILOGRAM, stock: 5, minStockLevel: 2, costPerUnit: 650, isAllergic: true },
  { title: 'Маскарпоне', unit: IngredientUnit.KILOGRAM, stock: 4, minStockLevel: 2, costPerUnit: 420, isAllergic: true },
  { title: 'Сир кисломолочний', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 85, isAllergic: true },
  { title: 'Масло вершкове', unit: IngredientUnit.KILOGRAM, stock: 8, minStockLevel: 3, costPerUnit: 180, isAllergic: true },
  // Овочі
  { title: 'Помідори', unit: IngredientUnit.KILOGRAM, stock: 30, minStockLevel: 10, costPerUnit: 45, isAllergic: false },
  { title: 'Огірки', unit: IngredientUnit.KILOGRAM, stock: 25, minStockLevel: 8, costPerUnit: 35, isAllergic: false },
  { title: 'Цибуля', unit: IngredientUnit.KILOGRAM, stock: 20, minStockLevel: 8, costPerUnit: 18, isAllergic: false },
  { title: 'Часник', unit: IngredientUnit.KILOGRAM, stock: 5, minStockLevel: 2, costPerUnit: 120, isAllergic: false },
  { title: 'Картопля', unit: IngredientUnit.KILOGRAM, stock: 50, minStockLevel: 20, costPerUnit: 15, isAllergic: false },
  { title: 'Морква', unit: IngredientUnit.KILOGRAM, stock: 20, minStockLevel: 8, costPerUnit: 20, isAllergic: false },
  { title: 'Буряк', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 18, isAllergic: false },
  { title: 'Капуста', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 22, isAllergic: false },
  { title: 'Салат Романо', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 85, isAllergic: false },
  { title: 'Авокадо', unit: IngredientUnit.PIECE, stock: 30, minStockLevel: 10, costPerUnit: 45, isAllergic: false },
  { title: 'Болгарський перець', unit: IngredientUnit.KILOGRAM, stock: 12, minStockLevel: 5, costPerUnit: 65, isAllergic: false },
  { title: 'Баклажани', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 55, isAllergic: false },
  { title: 'Кабачки', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 35, isAllergic: false },
  { title: 'Гриби шампіньйони', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 75, isAllergic: false },
  { title: 'Білі гриби', unit: IngredientUnit.KILOGRAM, stock: 5, minStockLevel: 2, costPerUnit: 320, isAllergic: false },
  // Фрукти та ягоди
  { title: 'Лимон', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 55, isAllergic: false },
  { title: 'Яблука', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 35, isAllergic: false },
  { title: 'Банани', unit: IngredientUnit.KILOGRAM, stock: 12, minStockLevel: 5, costPerUnit: 42, isAllergic: false },
  { title: 'Ягоди мікс', unit: IngredientUnit.KILOGRAM, stock: 8, minStockLevel: 3, costPerUnit: 180, isAllergic: false },
  { title: 'Апельсини', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 48, isAllergic: false },
  // Інше
  { title: 'Яйця', unit: IngredientUnit.PIECE, stock: 200, minStockLevel: 50, costPerUnit: 4.5, isAllergic: true },
  { title: 'Борошно', unit: IngredientUnit.KILOGRAM, stock: 30, minStockLevel: 10, costPerUnit: 22, isAllergic: true },
  { title: 'Цукор', unit: IngredientUnit.KILOGRAM, stock: 20, minStockLevel: 8, costPerUnit: 28, isAllergic: false },
  { title: 'Сіль', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 3, costPerUnit: 12, isAllergic: false },
  { title: 'Перець чорний', unit: IngredientUnit.GRAM, stock: 500, minStockLevel: 150, costPerUnit: 0.8, isAllergic: false },
  { title: 'Оливкова олія', unit: IngredientUnit.LITER, stock: 15, minStockLevel: 5, costPerUnit: 185, isAllergic: false },
  { title: 'Соняшникова олія', unit: IngredientUnit.LITER, stock: 20, minStockLevel: 8, costPerUnit: 58, isAllergic: false },
  { title: 'Спагетті', unit: IngredientUnit.KILOGRAM, stock: 15, minStockLevel: 5, costPerUnit: 45, isAllergic: true },
  { title: 'Рис', unit: IngredientUnit.KILOGRAM, stock: 20, minStockLevel: 8, costPerUnit: 38, isAllergic: false },
  { title: 'Вівсяні пластівці', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 4, costPerUnit: 55, isAllergic: true },
  { title: 'Какао', unit: IngredientUnit.KILOGRAM, stock: 3, minStockLevel: 1, costPerUnit: 280, isAllergic: false },
  { title: 'Шоколад чорний', unit: IngredientUnit.KILOGRAM, stock: 5, minStockLevel: 2, costPerUnit: 320, isAllergic: true },
  { title: 'Кава зерна', unit: IngredientUnit.KILOGRAM, stock: 10, minStockLevel: 3, costPerUnit: 420, isAllergic: false },
  { title: 'Чай асорті', unit: IngredientUnit.KILOGRAM, stock: 3, minStockLevel: 1, costPerUnit: 180, isAllergic: false },
  { title: 'Оливки', unit: IngredientUnit.KILOGRAM, stock: 5, minStockLevel: 2, costPerUnit: 145, isAllergic: false },
  { title: 'Хліб', unit: IngredientUnit.PIECE, stock: 50, minStockLevel: 15, costPerUnit: 18, isAllergic: true },
];

// Logical connections dish-ingredients (supports both ingredients and semi-finished products)
type DishComponent = { ingredient?: string; semiFinishedProduct?: string; quantity: number };
const dishIngredientsMapping: Record<string, DishComponent[]> = {
  // Breakfasts
  'Яєчня з беконом': [
    { ingredient: 'Яйця', quantity: 3 },
    { ingredient: 'Бекон', quantity: 0.1 },
    { ingredient: 'Масло вершкове', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.005 },
    { ingredient: 'Перець чорний', quantity: 2 },
  ],
  'Омлет з овочами': [
    { ingredient: 'Яйця', quantity: 3 },
    { ingredient: 'Молоко', quantity: 0.05 },
    { ingredient: 'Помідори', quantity: 0.1 },
    { ingredient: 'Болгарський перець', quantity: 0.05 },
    { ingredient: 'Цибуля', quantity: 0.03 },
    { ingredient: 'Масло вершкове', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Сирники з джемом': [
    { ingredient: 'Сир кисломолочний', quantity: 0.25 },
    { ingredient: 'Яйця', quantity: 1 },
    { ingredient: 'Борошно', quantity: 0.03 },
    { ingredient: 'Цукор', quantity: 0.02 },
    { ingredient: 'Ягоди мікс', quantity: 0.05 },
    { ingredient: 'Масло вершкове', quantity: 0.02 },
  ],
  'Вівсянка з фруктами': [
    { ingredient: 'Вівсяні пластівці', quantity: 0.08 },
    { ingredient: 'Молоко', quantity: 0.2 },
    { ingredient: 'Банани', quantity: 0.1 },
    { ingredient: 'Яблука', quantity: 0.05 },
    { ingredient: 'Ягоди мікс', quantity: 0.03 },
    { ingredient: 'Цукор', quantity: 0.01 },
  ],
  'Тости з авокадо': [
    { ingredient: 'Хліб', quantity: 2 },
    { ingredient: 'Авокадо', quantity: 1 },
    { ingredient: 'Яйця', quantity: 1 },
    { ingredient: 'Лимон', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.003 },
    { ingredient: 'Оливкова олія', quantity: 0.01 },
  ],
  // Salads
  'Цезар з куркою': [
    { ingredient: 'Куряче філе', quantity: 0.15 },
    { ingredient: 'Салат Романо', quantity: 0.1 },
    { ingredient: 'Пармезан', quantity: 0.03 },
    { ingredient: 'Хліб', quantity: 0.5 },
    { semiFinishedProduct: 'Заправка Цезар', quantity: 0.05 },
  ],
  'Грецький салат': [
    { ingredient: 'Помідори', quantity: 0.15 },
    { ingredient: 'Огірки', quantity: 0.1 },
    { ingredient: 'Сир Фета', quantity: 0.08 },
    { ingredient: 'Цибуля', quantity: 0.03 },
    { ingredient: 'Болгарський перець', quantity: 0.05 },
    { ingredient: 'Оливки', quantity: 0.03 },
    { ingredient: 'Оливкова олія', quantity: 0.02 },
  ],
  'Салат з тунцем': [
    { ingredient: 'Тунець', quantity: 0.12 },
    { ingredient: 'Салат Романо', quantity: 0.08 },
    { ingredient: 'Помідори', quantity: 0.1 },
    { ingredient: 'Яйця', quantity: 1 },
    { ingredient: 'Оливки', quantity: 0.03 },
    { ingredient: 'Оливкова олія', quantity: 0.02 },
    { ingredient: 'Лимон', quantity: 0.02 },
  ],
  'Вітамінний салат': [
    { ingredient: 'Капуста', quantity: 0.15 },
    { ingredient: 'Морква', quantity: 0.1 },
    { ingredient: 'Огірки', quantity: 0.08 },
    { ingredient: 'Болгарський перець', quantity: 0.05 },
    { ingredient: 'Соняшникова олія', quantity: 0.02 },
    { ingredient: 'Лимон', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.003 },
  ],
  // Soups
  'Борщ український': [
    { ingredient: 'Буряк', quantity: 0.15 },
    { ingredient: 'Капуста', quantity: 0.1 },
    { ingredient: 'Картопля', quantity: 0.12 },
    { ingredient: 'Морква', quantity: 0.05 },
    { ingredient: 'Цибуля', quantity: 0.05 },
    { ingredient: 'Помідори', quantity: 0.05 },
    { ingredient: 'Свинина', quantity: 0.1 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Крем-суп грибний': [
    { ingredient: 'Білі гриби', quantity: 0.15 },
    { ingredient: 'Гриби шампіньйони', quantity: 0.1 },
    { ingredient: 'Вершки 33%', quantity: 0.15 },
    { ingredient: 'Цибуля', quantity: 0.05 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Масло вершкове', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Солянка м\'ясна': [
    { ingredient: 'Свинина', quantity: 0.1 },
    { ingredient: 'Куряче філе', quantity: 0.08 },
    { ingredient: 'Бекон', quantity: 0.05 },
    { ingredient: 'Цибуля', quantity: 0.05 },
    { ingredient: 'Огірки', quantity: 0.05 },
    { ingredient: 'Оливки', quantity: 0.03 },
    { ingredient: 'Помідори', quantity: 0.05 },
    { ingredient: 'Лимон', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Курячий бульйон': [
    { semiFinishedProduct: 'Курячий бульйон (концентрат)', quantity: 0.3 },
    { ingredient: 'Картопля', quantity: 0.08 },
    { ingredient: 'Сіль', quantity: 0.003 },
  ],
  // Main dishes
  'Стейк Рібай': [
    { ingredient: 'Яловичина (рібай)', quantity: 0.35 },
    { ingredient: 'Оливкова олія', quantity: 0.02 },
    { ingredient: 'Масло вершкове', quantity: 0.03 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Сіль', quantity: 0.005 },
    { ingredient: 'Перець чорний', quantity: 3 },
  ],
  'Лосось на грилі': [
    { ingredient: 'Лосось', quantity: 0.25 },
    { ingredient: 'Лимон', quantity: 0.03 },
    { ingredient: 'Оливкова олія', quantity: 0.02 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Кабачки', quantity: 0.1 },
    { ingredient: 'Болгарський перець', quantity: 0.08 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Курка по-київськи': [
    { ingredient: 'Куряче філе', quantity: 0.2 },
    { ingredient: 'Масло вершкове', quantity: 0.05 },
    { ingredient: 'Яйця', quantity: 1 },
    { ingredient: 'Борошно', quantity: 0.03 },
    { ingredient: 'Хліб', quantity: 0.5 },
    { ingredient: 'Соняшникова олія', quantity: 0.1 },
    { ingredient: 'Сіль', quantity: 0.005 },
  ],
  'Свинячі реберця BBQ': [
    { ingredient: 'Свинина', quantity: 0.4 },
    { semiFinishedProduct: 'Соус BBQ', quantity: 0.1 },
    { ingredient: 'Сіль', quantity: 0.005 },
    { ingredient: 'Перець чорний', quantity: 3 },
  ],
  'Паста Карбонара': [
    { ingredient: 'Спагетті', quantity: 0.15 },
    { ingredient: 'Бекон', quantity: 0.1 },
    { ingredient: 'Яйця', quantity: 2 },
    { ingredient: 'Пармезан', quantity: 0.05 },
    { ingredient: 'Вершки 33%', quantity: 0.05 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Перець чорний', quantity: 3 },
  ],
  'Рататуй': [
    { ingredient: 'Баклажани', quantity: 0.12 },
    { ingredient: 'Кабачки', quantity: 0.12 },
    { ingredient: 'Помідори', quantity: 0.15 },
    { ingredient: 'Болгарський перець', quantity: 0.1 },
    { ingredient: 'Цибуля', quantity: 0.05 },
    { ingredient: 'Часник', quantity: 0.01 },
    { ingredient: 'Оливкова олія', quantity: 0.03 },
  ],
  'Качина грудка': [
    { ingredient: 'Качина грудка', quantity: 0.3 },
    { ingredient: 'Ягоди мікс', quantity: 0.05 },
    { ingredient: 'Апельсини', quantity: 0.1 },
    { ingredient: 'Масло вершкове', quantity: 0.02 },
    { ingredient: 'Цукор', quantity: 0.02 },
    { ingredient: 'Сіль', quantity: 0.005 },
    { ingredient: 'Перець чорний', quantity: 2 },
  ],
  'Шашлик зі свинини': [
    { ingredient: 'Свинина', quantity: 0.3 },
    { semiFinishedProduct: 'Маринад для шашлику', quantity: 0.15 },
    { ingredient: 'Помідори', quantity: 0.1 },
    { ingredient: 'Болгарський перець', quantity: 0.08 },
  ],
  // Desserts
  'Тірамісу': [
    { ingredient: 'Маскарпоне', quantity: 0.15 },
    { ingredient: 'Яйця', quantity: 2 },
    { ingredient: 'Цукор', quantity: 0.05 },
    { ingredient: 'Кава зерна', quantity: 0.01 },
    { ingredient: 'Какао', quantity: 0.01 },
    { ingredient: 'Борошно', quantity: 0.05 },
  ],
  'Чізкейк Нью-Йорк': [
    { ingredient: 'Сир кисломолочний', quantity: 0.2 },
    { ingredient: 'Вершки 33%', quantity: 0.1 },
    { ingredient: 'Яйця', quantity: 2 },
    { ingredient: 'Цукор', quantity: 0.05 },
    { semiFinishedProduct: 'Пісочне тісто', quantity: 0.15 },
  ],
  'Наполеон': [
    { ingredient: 'Борошно', quantity: 0.15 },
    { ingredient: 'Масло вершкове', quantity: 0.1 },
    { semiFinishedProduct: 'Заварний крем', quantity: 0.2 },
  ],
  'Панна Котта': [
    { ingredient: 'Вершки 33%', quantity: 0.2 },
    { ingredient: 'Молоко', quantity: 0.1 },
    { ingredient: 'Цукор', quantity: 0.04 },
    { ingredient: 'Ягоди мікс', quantity: 0.05 },
  ],
  'Шоколадний фондан': [
    { ingredient: 'Шоколад чорний', quantity: 0.1 },
    { ingredient: 'Масло вершкове', quantity: 0.05 },
    { ingredient: 'Яйця', quantity: 2 },
    { ingredient: 'Цукор', quantity: 0.04 },
    { ingredient: 'Борошно', quantity: 0.03 },
    { ingredient: 'Какао', quantity: 0.02 },
  ],
  // Drinks
  'Капучіно': [
    { ingredient: 'Кава зерна', quantity: 0.02 },
    { ingredient: 'Молоко', quantity: 0.15 },
  ],
  'Латте': [
    { ingredient: 'Кава зерна', quantity: 0.02 },
    { ingredient: 'Молоко', quantity: 0.25 },
  ],
  'Американо': [
    { ingredient: 'Кава зерна', quantity: 0.02 },
  ],
  'Свіжий сік': [
    { ingredient: 'Апельсини', quantity: 0.3 },
  ],
  'Чай': [
    { ingredient: 'Чай асорті', quantity: 0.005 },
  ],
  'Лимонад домашній': [
    { ingredient: 'Лимон', quantity: 0.1 },
    { ingredient: 'Цукор', quantity: 0.05 },
  ],
  'Смузі ягідний': [
    { ingredient: 'Ягоди мікс', quantity: 0.15 },
    { ingredient: 'Молоко', quantity: 0.15 },
    { ingredient: 'Банани', quantity: 0.1 },
    { ingredient: 'Цукор', quantity: 0.02 },
  ],
};

const supplierNames = [
  'ТОВ "Фреш Продукт"', 'ПП "М\'ясний двір"', 'ФОП Коваленко', 'ТОВ "Молочна ферма"',
  'ПП "Овочі та фрукти"', 'ТОВ "Seafood Ukraine"', 'ФОП Мельник', 'ТОВ "Бейкер Хаус"',
  'ПП "Напої Оптом"', 'ТОВ "Господар"', 'ФОП Петренко',
];

// ============ Main Seed Function ============
async function seed() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('MONGODB_URI is not defined');
    process.exit(1);
  }

  console.log('Connecting to MongoDB...');
  await connect(mongoUri, { dbName: 'zesty' });
  console.log('Connected!');

  const db = connection.db;
  if (!db) {
    console.error('Database connection failed');
    process.exit(1);
  }

  // Drop all collections
  console.log('\n🗑️  Clearing existing data...');
  const collections = ['staffs', 'menus', 'dishes', 'ingredients', 'dishingredients', 'tables', 'orders', 'orderdishes', 'receipts', 'expenses', 'incomes', 'salarypayments', 'users', 'semifinishedproducts'];
  for (const col of collections) {
    try {
      await db.collection(col).drop();
      console.log(`   Dropped: ${col}`);
    } catch {
      console.log(`   Collection ${col} doesn't exist, skipping...`);
    }
  }

  // Аналітика до сьогоднішнього дня
  const now = new Date();
  // Аналітика починається з 1 березня 2026
  const startDate = new Date('2026-03-01T00:00:00Z');

  // ============ Create Staff ============
  console.log('\n👥 Creating staff...');
  const staffMembers: any[] = [];

  // Admins (2)
  for (let i = 0; i < 2; i++) {
    const isMale = i % 2 === 0;
    staffMembers.push({
      _id: new Types.ObjectId(),
      firstName: isMale ? randomElement(ukrainianFirstNamesMale) : randomElement(ukrainianFirstNamesFemale),
      lastName: randomElement(ukrainianLastNames),
      gender: isMale ? StaffGender.MALE : StaffGender.FEMALE,
      phoneNumber: `+38067${randomInt(1000000, 9999999)}`,
      address: randomElement(ukrainianAddresses),
      position: StaffPosition.ADMIN,
      status: StaffStatus.ACTIVE,
      baseSalary: randomInt(28000, 38000),
      salaryType: SalaryType.MONTHLY,
      bankAccount: `UA${randomInt(10000000000000, 99999999999999)}${randomInt(10000000000000, 99999999999999)}`.slice(0, 29),
      bankName: randomElement(bankNames),
      hired: randomDate(new Date('2022-01-01'), startDate),
      created: new Date(),
      updated: new Date(),
    });
  }

  // Cooks (5)
  for (let i = 0; i < 5; i++) {
    const isMale = Math.random() > 0.3;
    staffMembers.push({
      _id: new Types.ObjectId(),
      firstName: isMale ? randomElement(ukrainianFirstNamesMale) : randomElement(ukrainianFirstNamesFemale),
      lastName: randomElement(ukrainianLastNames),
      gender: isMale ? StaffGender.MALE : StaffGender.FEMALE,
      phoneNumber: `+38050${randomInt(1000000, 9999999)}`,
      address: randomElement(ukrainianAddresses),
      position: StaffPosition.COOK,
      status: i < 4 ? StaffStatus.ACTIVE : StaffStatus.OUT_OF_OFFICE,
      baseSalary: randomInt(800, 1200),
      salaryType: SalaryType.SHIFT_BASED,
      bankAccount: `UA${randomInt(10000000000000, 99999999999999)}${randomInt(10000000000000, 99999999999999)}`.slice(0, 29),
      bankName: randomElement(bankNames),
      hired: randomDate(new Date('2022-06-01'), startDate),
      created: new Date(),
      updated: new Date(),
    });
  }

  // Waiters (8)
  for (let i = 0; i < 8; i++) {
    const isMale = Math.random() > 0.5;
    staffMembers.push({
      _id: new Types.ObjectId(),
      firstName: isMale ? randomElement(ukrainianFirstNamesMale) : randomElement(ukrainianFirstNamesFemale),
      lastName: randomElement(ukrainianLastNames),
      gender: isMale ? StaffGender.MALE : StaffGender.FEMALE,
      phoneNumber: `+38097${randomInt(1000000, 9999999)}`,
      address: randomElement(ukrainianAddresses),
      position: StaffPosition.WAITER,
      status: i < 7 ? StaffStatus.ACTIVE : StaffStatus.SUSPENDED,
      baseSalary: randomInt(120, 180),
      salaryType: SalaryType.HOURLY,
      bankAccount: `UA${randomInt(10000000000000, 99999999999999)}${randomInt(10000000000000, 99999999999999)}`.slice(0, 29),
      bankName: randomElement(bankNames),
      hired: randomDate(new Date('2023-01-01'), startDate),
      created: new Date(),
      updated: new Date(),
    });
  }

  // Bartenders (2)
  for (let i = 0; i < 2; i++) {
    const isMale = Math.random() > 0.4;
    staffMembers.push({
      _id: new Types.ObjectId(),
      firstName: isMale ? randomElement(ukrainianFirstNamesMale) : randomElement(ukrainianFirstNamesFemale),
      lastName: randomElement(ukrainianLastNames),
      gender: isMale ? StaffGender.MALE : StaffGender.FEMALE,
      phoneNumber: `+38063${randomInt(1000000, 9999999)}`,
      address: randomElement(ukrainianAddresses),
      position: StaffPosition.BARTENDER,
      status: StaffStatus.ACTIVE,
      baseSalary: randomInt(150, 200),
      salaryType: SalaryType.HOURLY,
      bankAccount: `UA${randomInt(10000000000000, 99999999999999)}${randomInt(10000000000000, 99999999999999)}`.slice(0, 29),
      bankName: randomElement(bankNames),
      hired: randomDate(new Date('2023-06-01'), startDate),
      created: new Date(),
      updated: new Date(),
    });
  }

  await db.collection('staffs').insertMany(staffMembers);
  console.log(`   Created ${staffMembers.length} staff members`);

  // ============ Create Tables ============
  console.log('\n🪑 Creating tables...');
  const tables: any[] = [];
  let tableNum = 1;

  // Main Hall (8 tables)
  for (let i = 0; i < 8; i++) {
    tables.push({
      _id: new Types.ObjectId(),
      number: tableNum++,
      name: `Стіл ${tableNum - 1}`,
      section: TableSection.MAIN_HALL,
      capacity: randomElement([2, 4, 4, 6]),
      status: TableStatus.AVAILABLE,
      created: new Date(),
      updated: new Date(),
    });
  }

  // Terrace (5 tables)
  for (let i = 0; i < 5; i++) {
    tables.push({
      _id: new Types.ObjectId(),
      number: tableNum++,
      name: `Тераса ${i + 1}`,
      section: TableSection.TERRACE,
      capacity: randomElement([2, 4, 6]),
      status: TableStatus.AVAILABLE,
      created: new Date(),
      updated: new Date(),
    });
  }

  // VIP (3 tables)
  for (let i = 0; i < 3; i++) {
    tables.push({
      _id: new Types.ObjectId(),
      number: tableNum++,
      name: `VIP ${i + 1}`,
      section: TableSection.VIP,
      capacity: randomElement([4, 6, 8]),
      status: TableStatus.AVAILABLE,
      created: new Date(),
      updated: new Date(),
    });
  }

  // Bar (4 tables)
  for (let i = 0; i < 4; i++) {
    tables.push({
      _id: new Types.ObjectId(),
      number: tableNum++,
      name: `Бар ${i + 1}`,
      section: TableSection.BAR,
      capacity: 2,
      status: TableStatus.AVAILABLE,
      created: new Date(),
      updated: new Date(),
    });
  }

  await db.collection('tables').insertMany(tables);
  console.log(`   Created ${tables.length} tables`);

  // ============ Create Menus ============
  console.log('\n📋 Creating menus...');
  const menus: any[] = menuTypes.map((m) => ({
    _id: new Types.ObjectId(),
    title: m.title,
    type: m.type,
    created: new Date(),
    updated: new Date(),
  }));

  await db.collection('menus').insertMany(menus);
  console.log(`   Created ${menus.length} menus`);

  // ============ Create Ingredients ============
  console.log('\n🥕 Creating ingredients...');
  const storageConditionsOptions = [
    'Холодильник 2-6°C',
    'Морозильна камера -18°C',
    'Сухе прохолодне місце',
    'Кімнатна температура',
    'Темне прохолодне місце',
  ];

  const ingredients: any[] = ingredientsData.map((ing) => {
    const receivedDate = randomDate(new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000), now);
    const shelfLifeDays = ing.unit === IngredientUnit.PIECE ? randomInt(3, 14) : randomInt(7, 60);
    const expiryDate = new Date(receivedDate.getTime() + shelfLifeDays * 24 * 60 * 60 * 1000);

    // Stock: for pieces - integers, for others - decimals
    const stockValue = ing.unit === IngredientUnit.PIECE || ing.unit === IngredientUnit.GRAM
      ? randomInt(Math.floor(ing.stock * 0.7), Math.floor(ing.stock * 1.3))
      : Math.round(randomFloat(ing.stock * 0.7, ing.stock * 1.3) * 10) / 10;

    return {
      _id: new Types.ObjectId(),
      title: ing.title,
      unit: ing.unit,
      stock: stockValue,
      minStockLevel: ing.minStockLevel,
      costPerUnit: ing.costPerUnit,
      isAllergic: ing.isAllergic,
      receivedDate,
      expiryDate,
      storageConditions: randomElement(storageConditionsOptions),
      supplier: randomElement(supplierNames),
      batchNote: Math.random() > 0.7 ? `Партія ${randomInt(1000, 9999)}` : undefined,
      created: new Date(),
      updated: new Date(),
    };
  });

  await db.collection('ingredients').insertMany(ingredients);
  console.log(`   Created ${ingredients.length} ingredients`);

  // ============ Create Semi-Finished Products ============
  console.log('\n🏭 Creating semi-finished products...');
  const semiFinishedProductsData = [
    {
      title: 'Заварний крем',
      description: 'Класичний заварний крем для десертів',
      unit: IngredientUnit.KILOGRAM,
      outputQuantity: 1,
      storageConditions: 'Холодильник 2-6°C, до 3 днів',
      recipe: [
        { ingredientTitle: 'Молоко', quantity: 0.5 },
        { ingredientTitle: 'Яйця', quantity: 4 },
        { ingredientTitle: 'Цукор', quantity: 0.15 },
        { ingredientTitle: 'Борошно', quantity: 0.05 },
        { ingredientTitle: 'Масло вершкове', quantity: 0.05 },
      ],
    },
    {
      title: 'Соус BBQ',
      description: 'Домашній соус для м\'яса BBQ',
      unit: IngredientUnit.LITER,
      outputQuantity: 1,
      storageConditions: 'Холодильник 2-6°C, до 14 днів',
      recipe: [
        { ingredientTitle: 'Помідори', quantity: 0.5 },
        { ingredientTitle: 'Цукор', quantity: 0.1 },
        { ingredientTitle: 'Цибуля', quantity: 0.1 },
        { ingredientTitle: 'Часник', quantity: 0.02 },
        { ingredientTitle: 'Перець чорний', quantity: 5 },
      ],
    },
    {
      title: 'Заправка Цезар',
      description: 'Класична заправка для салату Цезар',
      unit: IngredientUnit.LITER,
      outputQuantity: 0.5,
      storageConditions: 'Холодильник 2-6°C, до 7 днів',
      recipe: [
        { ingredientTitle: 'Яйця', quantity: 2 },
        { ingredientTitle: 'Оливкова олія', quantity: 0.2 },
        { ingredientTitle: 'Пармезан', quantity: 0.05 },
        { ingredientTitle: 'Часник', quantity: 0.01 },
        { ingredientTitle: 'Лимон', quantity: 0.03 },
      ],
    },
    {
      title: 'Курячий бульйон (концентрат)',
      description: 'Концентрований курячий бульйон',
      unit: IngredientUnit.LITER,
      outputQuantity: 2,
      storageConditions: 'Холодильник 2-6°C, до 5 днів',
      recipe: [
        { ingredientTitle: 'Куряче філе', quantity: 1 },
        { ingredientTitle: 'Морква', quantity: 0.2 },
        { ingredientTitle: 'Цибуля', quantity: 0.2 },
        { ingredientTitle: 'Сіль', quantity: 0.02 },
        { ingredientTitle: 'Перець чорний', quantity: 3 },
      ],
    },
    {
      title: 'Пісочне тісто',
      description: 'Тісто для тартів та чізкейків',
      unit: IngredientUnit.KILOGRAM,
      outputQuantity: 1,
      storageConditions: 'Холодильник 2-6°C, до 5 днів, або морозильник до 30 днів',
      recipe: [
        { ingredientTitle: 'Борошно', quantity: 0.3 },
        { ingredientTitle: 'Масло вершкове', quantity: 0.15 },
        { ingredientTitle: 'Яйця', quantity: 1 },
        { ingredientTitle: 'Цукор', quantity: 0.05 },
        { ingredientTitle: 'Сіль', quantity: 0.003 },
      ],
    },
    {
      title: 'Маринад для шашлику',
      description: 'Класичний маринад з цибулею',
      unit: IngredientUnit.LITER,
      outputQuantity: 1,
      storageConditions: 'Холодильник 2-6°C, до 3 днів',
      recipe: [
        { ingredientTitle: 'Цибуля', quantity: 0.3 },
        { ingredientTitle: 'Лимон', quantity: 0.1 },
        { ingredientTitle: 'Оливкова олія', quantity: 0.1 },
        { ingredientTitle: 'Сіль', quantity: 0.02 },
        { ingredientTitle: 'Перець чорний', quantity: 5 },
      ],
    },
    {
      title: 'Томатний соус',
      description: 'Базовий томатний соус для пасти та піци',
      unit: IngredientUnit.LITER,
      outputQuantity: 1,
      storageConditions: 'Холодильник 2-6°C, до 7 днів',
      recipe: [
        { ingredientTitle: 'Помідори', quantity: 1 },
        { ingredientTitle: 'Цибуля', quantity: 0.1 },
        { ingredientTitle: 'Часник', quantity: 0.02 },
        { ingredientTitle: 'Оливкова олія', quantity: 0.05 },
        { ingredientTitle: 'Цукор', quantity: 0.02 },
        { ingredientTitle: 'Сіль', quantity: 0.01 },
      ],
    },
    {
      title: 'Грибний соус',
      description: 'Вершковий грибний соус',
      unit: IngredientUnit.LITER,
      outputQuantity: 0.5,
      storageConditions: 'Холодильник 2-6°C, до 3 днів',
      recipe: [
        { ingredientTitle: 'Гриби шампіньйони', quantity: 0.3 },
        { ingredientTitle: 'Вершки 33%', quantity: 0.2 },
        { ingredientTitle: 'Цибуля', quantity: 0.05 },
        { ingredientTitle: 'Масло вершкове', quantity: 0.03 },
        { ingredientTitle: 'Сіль', quantity: 0.005 },
      ],
    },
  ];

  const semiFinishedProducts: any[] = semiFinishedProductsData.map((sfp) => {
    const productionDate = randomDate(new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), now);
    const shelfLifeDays = randomInt(5, 14);
    const expiryDate = new Date(productionDate.getTime() + shelfLifeDays * 24 * 60 * 60 * 1000);

    const recipe = sfp.recipe.map((item) => {
      const ingredient = ingredients.find((ing) => ing.title === item.ingredientTitle);
      return {
        ingredient: ingredient?._id,
        quantity: item.quantity,
        _ingredientData: ingredient, // temporary for cost calculation
      };
    }).filter((item) => item.ingredient);

    // Calculate costPerUnit based on recipe ingredients
    const totalRecipeCost = recipe.reduce((sum, item) => {
      const ingredientCost = item._ingredientData?.costPerUnit || 0;
      return sum + (item.quantity * ingredientCost);
    }, 0);
    const costPerUnit = sfp.outputQuantity > 0
      ? Math.round((totalRecipeCost / sfp.outputQuantity) * 100) / 100
      : 0;

    // Clean up temporary data
    const cleanRecipe = recipe.map(({ _ingredientData, ...rest }) => rest);

    // Stock: non-round values, mostly good stock levels
    const stockValue = Math.round(randomFloat(8, 25) * 10) / 10;

    return {
      _id: new Types.ObjectId(),
      title: sfp.title,
      description: sfp.description,
      unit: sfp.unit,
      stock: stockValue,
      productionDate,
      expiryDate,
      storageConditions: sfp.storageConditions,
      recipe: cleanRecipe,
      outputQuantity: sfp.outputQuantity,
      costPerUnit,
      created: new Date(),
      updated: new Date(),
    };
  });

  await db.collection('semifinishedproducts').insertMany(semiFinishedProducts);
  console.log(`   Created ${semiFinishedProducts.length} semi-finished products`);

  // ============ Create Dishes ============
  console.log('\n🍽️  Creating dishes...');
  const dishes: any[] = dishesData.map((dish, index) => {
    const menu = menus.find((m) => m.type === dish.menu);
    return {
      _id: new Types.ObjectId(),
      dishId: index + 1,
      title: dish.title,
      description: dish.description,
      menu: menu?._id,
      price: dish.price,
      photo: `https://ik.imagekit.io/nextdrn/zesty/dishes/${dish.photo}.webp`,
      status: Math.random() > 0.1 ? DishStatus.AVAILABLE : DishStatus.OUT_OF_STOCK,
      likes: randomInt(5, 150),
      weight: dish.weight,
      calories: dish.calories,
      preparationTime: dish.preparationTime,
      allergens: dish.allergens,
      created: new Date(),
      updated: new Date(),
    };
  });

  await db.collection('dishes').insertMany(dishes);
  console.log(`   Created ${dishes.length} dishes`);

  // ============ Create DishIngredients ============
  console.log('\n🔗 Creating dish-ingredient relations...');
  const dishIngredients: any[] = [];
  for (const dish of dishes) {
    const mapping = dishIngredientsMapping[dish.title];
    if (mapping) {
      for (const item of mapping) {
        if (item.ingredient) {
          const ingredient = ingredients.find((ing) => ing.title === item.ingredient);
          if (ingredient) {
            dishIngredients.push({
              _id: new Types.ObjectId(),
              dish: dish._id,
              ingredient: ingredient._id,
              quantity: item.quantity,
              created: new Date(),
              updated: new Date(),
            });
          }
        } else if (item.semiFinishedProduct) {
          const sfp = semiFinishedProducts.find((s) => s.title === item.semiFinishedProduct);
          if (sfp) {
            dishIngredients.push({
              _id: new Types.ObjectId(),
              dish: dish._id,
              semiFinishedProduct: sfp._id,
              quantity: item.quantity,
              created: new Date(),
              updated: new Date(),
            });
          }
        }
      }
    } else {
      console.warn(`   Warning: No ingredient mapping for dish "${dish.title}"`);
    }
  }

  await db.collection('dishingredients').insertMany(dishIngredients);
  console.log(`   Created ${dishIngredients.length} dish-ingredient relations`);

  // ============ Create Orders & OrderDishes ============
  console.log('\n📝 Creating orders...');
  const orders: any[] = [];
  const orderDishes: any[] = [];
  const receipts: any[] = [];

  const waiters = staffMembers.filter((s) => s.position === StaffPosition.WAITER);
  const cooks = staffMembers.filter((s) => s.position === StaffPosition.COOK);

  // Generate historical orders (15-25 orders per day, excluding today)
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  for (let d = new Date(startDate); d <= yesterday; d.setDate(d.getDate() + 1)) {
    const ordersPerDay = randomInt(15, 25);

    for (let i = 0; i < ordersPerDay; i++) {
      const orderDate = new Date(d);
      orderDate.setHours(randomInt(10, 22), randomInt(0, 59), randomInt(0, 59));

      const waiter = randomElement(waiters);
      const table = randomElement(tables);
      const numDishes = randomInt(2, 6);
      const selectedDishes = [...dishes].sort(() => Math.random() - 0.5).slice(0, numDishes);

      let totalPrice = 0;
      const orderId = new Types.ObjectId();

      // Create order dishes
      for (const dish of selectedDishes) {
        const quantity = randomInt(1, 3);
        const price = dish.price * quantity;
        totalPrice += price;

        orderDishes.push({
          _id: new Types.ObjectId(),
          order: orderId,
          dish: dish._id,
          quantity,
          price: dish.price,
          status: OrderDishStatus.SERVED,
          staff: randomElement(cooks)._id,
          paymentMethod: randomElement([OrderPaymentMethod.CARD, OrderPaymentMethod.CASH]),
          created: orderDate,
          updated: orderDate,
        });
      }

      // Historical order - completed or cancelled
      let orderStatus: OrderStatus;
      let completedDate: Date | null = null;

      const isCancelled = Math.random() > 0.97; // 3% cancelled
      if (isCancelled) {
        orderStatus = OrderStatus.CANCELLED;
      } else {
        orderStatus = OrderStatus.COMPLETED;
        completedDate = new Date(orderDate.getTime() + randomInt(30, 90) * 60000);
      }

      const order = {
        _id: orderId,
        staff: waiter._id,
        table: table._id,
        status: orderStatus,
        totalPrice,
        paymentMethod: randomElement([OrderPaymentMethod.CARD, OrderPaymentMethod.CARD, OrderPaymentMethod.CASH, OrderPaymentMethod.MIXED]),
        created: orderDate,
        updated: completedDate || orderDate,
        completed: completedDate,
      };

      orders.push(order);

      // Create receipt for completed orders
      if (orderStatus === OrderStatus.COMPLETED && completedDate) {
        receipts.push({
          _id: new Types.ObjectId(),
          orderId: orderId,
          table: table._id.toString(),
          staff: waiter._id.toString(),
          total: totalPrice,
          paymentMethod: order.paymentMethod === OrderPaymentMethod.CARD ? ReceiptPaymentMethod.CARD : ReceiptPaymentMethod.CASH,
          status: ReceiptStatus.PAID,
          issued: completedDate,
          paid: completedDate,
          created: completedDate,
          updated: completedDate,
        });
      }
    }
  }

  // ============ Create 5 Active Orders (fresh, 0-15 minutes ago) ============
  // Total 14 dishes: 3 PENDING, 7 COOKING, 4 READY
  const activeOrderTimes = [14, 11, 8, 5, 2]; // minutes ago
  const dishStatusQueue: OrderDishStatus[] = [
    // 3 PENDING
    OrderDishStatus.PENDING, OrderDishStatus.PENDING, OrderDishStatus.PENDING,
    // 7 COOKING
    OrderDishStatus.COOKING, OrderDishStatus.COOKING, OrderDishStatus.COOKING,
    OrderDishStatus.COOKING, OrderDishStatus.COOKING, OrderDishStatus.COOKING, OrderDishStatus.COOKING,
    // 4 READY
    OrderDishStatus.READY, OrderDishStatus.READY, OrderDishStatus.READY, OrderDishStatus.READY,
  ];
  // Shuffle the status queue
  const shuffledStatuses = [...dishStatusQueue].sort(() => Math.random() - 0.5);
  let statusIndex = 0;

  // Distribute 14 dishes across 5 orders: 3, 3, 3, 3, 2
  const dishesPerOrder = [3, 3, 3, 3, 2];

  for (let i = 0; i < 5; i++) {
    const minutesAgo = activeOrderTimes[i];
    const orderDate = new Date(now.getTime() - minutesAgo * 60 * 1000);

    const waiter = randomElement(waiters);
    const table = tables[i % tables.length]; // Use different tables
    const numDishes = dishesPerOrder[i];
    const selectedDishes = [...dishes].sort(() => Math.random() - 0.5).slice(0, numDishes);

    let totalPrice = 0;
    const orderId = new Types.ObjectId();

    // Create order dishes with predetermined statuses
    for (const dish of selectedDishes) {
      const quantity = randomInt(1, 2);
      const price = dish.price * quantity;
      totalPrice += price;

      const dishStatus = shuffledStatuses[statusIndex] || OrderDishStatus.COOKING;
      statusIndex++;

      orderDishes.push({
        _id: new Types.ObjectId(),
        order: orderId,
        dish: dish._id,
        quantity,
        price: dish.price,
        status: dishStatus,
        staff: randomElement(cooks)._id,
        paymentMethod: randomElement([OrderPaymentMethod.CARD, OrderPaymentMethod.CASH]),
        created: orderDate,
        updated: orderDate,
      });
    }

    const orderStatus = i < 2 ? OrderStatus.OPEN : OrderStatus.IN_PROGRESS;

    orders.push({
      _id: orderId,
      staff: waiter._id,
      table: table._id,
      status: orderStatus,
      totalPrice,
      paymentMethod: OrderPaymentMethod.CARD,
      created: orderDate,
      updated: orderDate,
      completed: null,
    });
  }

  console.log('   Created 5 active orders (0-15 min ago)');

  await db.collection('orders').insertMany(orders);
  console.log(`   Created ${orders.length} orders`);

  await db.collection('orderdishes').insertMany(orderDishes);
  console.log(`   Created ${orderDishes.length} order dishes`);

  await db.collection('receipts').insertMany(receipts);
  console.log(`   Created ${receipts.length} receipts`);

  // ============ Create Incomes ============
  console.log('\n💰 Creating incomes...');
  const incomes: any[] = [];

  // Create income records for all completed orders (matching receipts)
  for (const receipt of receipts) {
    const table = tables.find((t) => t._id.toString() === receipt.table);

    incomes.push({
      _id: new Types.ObjectId(),
      category: IncomeCategory.SALES,
      amount: receipt.total,
      description: table ? `Замовлення - ${table.name}` : 'Замовлення',
      date: receipt.paid,
      source: table?.name || undefined,
      referenceNumber: receipt.orderId.toString(),
      created: receipt.paid,
      updated: receipt.paid,
    });
  }

  // Add some catering income entries (2-4 per month)
  const cateringEvents = [
    'Корпоратив компанії "ТехноСофт"',
    'Весілля Петренко',
    'День народження (банкет)',
    'Корпоратив IT-компанії',
    'Випускний вечір',
    'Ювілей 50 років',
    'Бізнес-ланч для делегації',
    'Презентація продукту',
    'Корпоративна вечірка',
    'Святковий банкет',
  ];

  for (let d = new Date(startDate); d <= yesterday; d.setDate(d.getDate() + 1)) {
    // Catering: ~3 events per month (every 10 days roughly)
    if (d.getDate() === 8 || d.getDate() === 18 || d.getDate() === 28) {
      const eventDate = new Date(d);
      eventDate.setHours(randomInt(12, 20), randomInt(0, 59));

      incomes.push({
        _id: new Types.ObjectId(),
        category: IncomeCategory.CATERING,
        amount: randomInt(15000, 85000),
        description: randomElement(cateringEvents),
        date: eventDate,
        source: randomElement(['Корпоративний клієнт', 'Приватна особа', 'Компанія', 'Організація']),
        referenceNumber: `CAT-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${randomInt(100, 999)}`,
        created: eventDate,
        updated: eventDate,
      });
    }

    // Events: ~1-2 per month (live music, themed nights, etc.)
    if (d.getDate() === 15 && Math.random() > 0.3) {
      const eventDate = new Date(d);
      eventDate.setHours(19, randomInt(0, 59));

      const eventDescriptions = [
        'Вечір живої музики',
        'Винна дегустація',
        'Тематична вечірка',
        'Stand-up вечір',
        'Джазовий вечір',
        'Майстер-клас з кулінарії',
      ];

      incomes.push({
        _id: new Types.ObjectId(),
        category: IncomeCategory.EVENTS,
        amount: randomInt(8000, 25000),
        description: randomElement(eventDescriptions),
        date: eventDate,
        source: 'Zesty Events',
        referenceNumber: `EVT-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`,
        created: eventDate,
        updated: eventDate,
      });
    }

    // Other income: occasional (gift cards sold, merchandise, etc.)
    if (d.getDate() === 1 && Math.random() > 0.5) {
      const eventDate = new Date(d);
      eventDate.setHours(randomInt(10, 18), randomInt(0, 59));

      const otherDescriptions = [
        'Продаж подарункових сертифікатів',
        'Мерчандайз (футболки, чашки)',
        'Оренда зали для фотосесії',
        'Продаж фірмових соусів',
      ];

      incomes.push({
        _id: new Types.ObjectId(),
        category: IncomeCategory.OTHER,
        amount: randomInt(1000, 8000),
        description: randomElement(otherDescriptions),
        date: eventDate,
        source: 'Zesty Shop',
        referenceNumber: `OTH-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}-${randomInt(100, 999)}`,
        created: eventDate,
        updated: eventDate,
      });
    }
  }

  await db.collection('incomes').insertMany(incomes);
  console.log(`   Created ${incomes.length} incomes`);

  // ============ Create Expenses ============
  console.log('\n💸 Creating expenses...');
  const expenses: any[] = [];

  for (let d = new Date(startDate); d <= now; d.setDate(d.getDate() + 1)) {
    const expenseDate = new Date(d);

    // Monthly expenses (rent, utilities) - 1st of each month
    if (d.getDate() === 1) {
      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.RENT,
        amount: 55000,
        description: `Оренда приміщення за ${d.toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' })}`,
        date: expenseDate,
        supplier: 'ТОВ "Комерційна нерухомість"',
        invoiceNumber: `INV-RENT-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`,
        created: expenseDate,
        updated: expenseDate,
      });

      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.UTILITIES,
        amount: randomInt(8000, 15000),
        description: `Комунальні послуги за ${d.toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' })}`,
        date: expenseDate,
        supplier: 'Київенерго',
        invoiceNumber: `INV-UTIL-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}`,
        created: expenseDate,
        updated: expenseDate,
      });
    }

    // Ingredients (3-5 times per week)
    if (Math.random() > 0.5) {
      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.INGREDIENTS,
        amount: randomInt(2000, 12000),
        description: `Закупівля продуктів`,
        date: expenseDate,
        supplier: randomElement(supplierNames),
        invoiceNumber: `INV-ING-${Date.now()}-${randomInt(100, 999)}`,
        created: expenseDate,
        updated: expenseDate,
      });
    }

    // Marketing (2-3 times per month)
    if (d.getDate() === 5 || d.getDate() === 15 || (d.getDate() === 25 && Math.random() > 0.5)) {
      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.MARKETING,
        amount: randomInt(3000, 15000),
        description: randomElement(['Реклама в Instagram', 'Реклама в Google', 'Флаєри та банери', 'Спонсорство заходу', 'SMM послуги']),
        date: expenseDate,
        supplier: randomElement(['Digital Agency', 'ФОП Маркетолог', 'ТОВ "Реклама Плюс"']),
        invoiceNumber: `INV-MKT-${Date.now()}-${randomInt(100, 999)}`,
        created: expenseDate,
        updated: expenseDate,
      });
    }

    // Equipment maintenance (1-2 times per month)
    if (d.getDate() === 10 || (d.getDate() === 20 && Math.random() > 0.6)) {
      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.EQUIPMENT_MAINTENANCE,
        amount: randomInt(1000, 25000),
        description: randomElement(['Ремонт холодильника', 'Обслуговування печі', 'Заміна фільтрів витяжки', 'Ремонт посудомийки', 'Сервіс кавомашини']),
        date: expenseDate,
        supplier: randomElement(['СервісТех', 'ФОП Майстер', 'ТОВ "Ремонт Обладнання"']),
        invoiceNumber: `INV-EQ-${Date.now()}-${randomInt(100, 999)}`,
        created: expenseDate,
        updated: expenseDate,
      });
    }

    // Other expenses (random)
    if (Math.random() > 0.9) {
      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.OTHER,
        amount: randomInt(500, 5000),
        description: randomElement(['Канцтовари', 'Миючі засоби', 'Уніформа персоналу', 'Декор', 'Дрібний ремонт']),
        date: expenseDate,
        supplier: randomElement(supplierNames),
        invoiceNumber: `INV-OTH-${Date.now()}-${randomInt(100, 999)}`,
        created: expenseDate,
        updated: expenseDate,
      });
    }
  }

  // ============ Create Salary Payments ============
  console.log('\n💰 Creating salary payments...');
  const salaryPayments: any[] = [];

  // Calculate months from startDate to now
  const monthsFromStart = (now.getFullYear() - startDate.getFullYear()) * 12
    + (now.getMonth() - startDate.getMonth());

  for (let m = 0; m < monthsFromStart; m++) {
    const paymentMonth = new Date(startDate);
    paymentMonth.setMonth(paymentMonth.getMonth() + m);

    const periodStart = new Date(paymentMonth.getFullYear(), paymentMonth.getMonth(), 1);
    const periodEnd = new Date(paymentMonth.getFullYear(), paymentMonth.getMonth() + 1, 0);

    for (const staff of staffMembers) {
      if (staff.status === StaffStatus.TERMINATED) continue;

      let baseAmount = 0;
      let hoursWorked: number | undefined;
      let shiftsWorked: number | undefined;

      switch (staff.salaryType) {
        case SalaryType.MONTHLY:
          baseAmount = staff.baseSalary;
          break;
        case SalaryType.HOURLY:
          hoursWorked = randomInt(140, 180);
          baseAmount = staff.baseSalary * hoursWorked;
          break;
        case SalaryType.SHIFT_BASED:
          shiftsWorked = randomInt(18, 24);
          baseAmount = staff.baseSalary * shiftsWorked;
          break;
      }

      const bonuses = Math.random() > 0.7 ? randomInt(500, 3000) : 0;
      const deductions = Math.random() > 0.85 ? randomInt(200, 1000) : 0;
      const totalAmount = baseAmount + bonuses - deductions;

      const paidAt = new Date(periodEnd.getFullYear(), periodEnd.getMonth() + 1, randomInt(5, 10));

      salaryPayments.push({
        _id: new Types.ObjectId(),
        staff: staff._id,
        baseAmount,
        bonuses,
        deductions,
        totalAmount,
        periodStart,
        periodEnd,
        hoursWorked,
        shiftsWorked,
        status: PaymentStatus.PAID,
        notes: bonuses > 0 ? 'Премія за хорошу роботу' : undefined,
        paidAt,
        created: periodEnd,
        updated: paidAt,
      });

      expenses.push({
        _id: new Types.ObjectId(),
        category: ExpenseCategory.SALARIES,
        amount: totalAmount,
        description: `Зарплата: ${staff.firstName} ${staff.lastName} за ${periodStart.toLocaleDateString('uk-UA', { month: 'long', year: 'numeric' })}`,
        date: paidAt,
        supplier: 'Внутрішній',
        invoiceNumber: `SAL-${staff._id.toString().slice(-6)}-${periodEnd.getFullYear()}${String(periodEnd.getMonth() + 1).padStart(2, '0')}`,
        created: paidAt,
        updated: paidAt,
      });
    }
  }

  await db.collection('salarypayments').insertMany(salaryPayments);
  console.log(`   Created ${salaryPayments.length} salary payments`);

  // Insert expenses (including salary expenses)
  await db.collection('expenses').insertMany(expenses);
  console.log(`   Created ${expenses.length} expenses (including salary expenses)`);

  // ============ Create Users ============
  console.log('\n👤 Creating users...');
  const bcrypt = await import('bcrypt');

  const users = [
    {
      email: 'admin@zesty.com',
      login: 'admin',
      password: await bcrypt.hash('admin', 10),
      role: 'ADMIN',
    },
    {
      email: 'service@zesty.com',
      login: 'service',
      password: await bcrypt.hash('service', 10),
      role: 'SERVICE',
    },
    {
      email: 'kitchen@zesty.com',
      login: 'kitchen',
      password: await bcrypt.hash('kitchen', 10),
      role: 'COOK',
    },
    {
      email: 'bar@zesty.com',
      login: 'bar',
      password: await bcrypt.hash('bar', 10),
      role: 'BAR',
    },
  ];

  for (const user of users) {
    await db.collection('users').insertOne({
      _id: new Types.ObjectId(),
      ...user,
      created: new Date(),
      updated: new Date(),
    });
  }
  console.log('   Created users:');
  console.log('   - admin (login: admin, password: admin) - повний доступ');
  console.log('   - service (login: service, password: service) - сторінка офіціанта');
  console.log('   - kitchen (login: kitchen, password: kitchen) - сторінка кухаря');
  console.log('   - bar (login: bar, password: bar) - сторінка бармена');

  // ============ Summary ============
  console.log('\n✅ Seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`   Staff: ${staffMembers.length}`);
  console.log(`   Tables: ${tables.length}`);
  console.log(`   Menus: ${menus.length}`);
  console.log(`   Dishes: ${dishes.length}`);
  console.log(`   Ingredients: ${ingredients.length}`);
  console.log(`   Semi-finished Products: ${semiFinishedProducts.length}`);
  console.log(`   Dish-Ingredients: ${dishIngredients.length}`);
  console.log(`   Orders: ${orders.length}`);
  console.log(`   Order Dishes: ${orderDishes.length}`);
  console.log(`   Receipts: ${receipts.length}`);
  console.log(`   Incomes: ${incomes.length}`);
  console.log(`   Expenses: ${expenses.length}`);
  console.log(`   Salary Payments: ${salaryPayments.length}`);

  await connection.close();
  console.log('\n👋 Disconnected from MongoDB');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
