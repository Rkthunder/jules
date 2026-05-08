import { pgTable, serial, text, varchar, timestamp, integer, doublePrecision, pgEnum, boolean } from 'drizzle-orm/pg-core';

export const roleEnum = pgEnum('role', ['user', 'restaurant_manager', 'grocery_manager', 'delivery_partner', 'rider', 'admin']);
export const orderStatusEnum = pgEnum('order_status', ['pending', 'accepted', 'preparing', 'picked_up', 'delivered', 'cancelled']);
export const rideStatusEnum = pgEnum('ride_status', ['pending', 'accepted', 'ongoing', 'completed', 'cancelled']);
export const vehicleTypeEnum = pgEnum('vehicle_type', ['bike', 'auto', 'car', 'taxi']);

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  role: roleEnum('role').default('user').notNull(),
  lat: doublePrecision('lat'),
  lon: doublePrecision('lon'),
  fcmToken: text('fcm_token'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const stores = pgTable('stores', {
  id: serial('id').primaryKey(),
  managerId: integer('manager_id').references(() => users.id).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  description: text('description'),
  address: text('address'),
  lat: doublePrecision('lat'),
  lon: doublePrecision('lon'),
  commissionRate: doublePrecision('commission_rate').default(10.0),
  isOpen: boolean('is_open').default(true),
});

export const items = pgTable('items', {
  id: serial('id').primaryKey(),
  storeId: integer('store_id').references(() => stores.id).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  price: doublePrecision('price').notNull(),
  image: text('image'),
  isAvailable: boolean('is_available').default(true),
});

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id').references(() => users.id).notNull(),
  storeId: integer('store_id').references(() => stores.id).notNull(),
  deliveryPartnerId: integer('delivery_partner_id').references(() => users.id),
  status: orderStatusEnum('status').default('pending').notNull(),
  totalPrice: doublePrecision('total_price').notNull(),
  deliveryFee: doublePrecision('delivery_fee').notNull(),
  commissionAmount: doublePrecision('commission_amount').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const rides = pgTable('rides', {
  id: serial('id').primaryKey(),
  customerId: integer('customer_id').references(() => users.id).notNull(),
  riderId: integer('rider_id').references(() => users.id),
  vehicleType: vehicleTypeEnum('vehicle_type').notNull(),
  status: rideStatusEnum('status').default('pending').notNull(),
  startLat: doublePrecision('start_lat').notNull(),
  startLon: doublePrecision('start_lon').notNull(),
  endLat: doublePrecision('end_lat').notNull(),
  endLon: doublePrecision('end_lon').notNull(),
  distanceKm: doublePrecision('distance_km').notNull(),
  pricePerKm: doublePrecision('price_per_km').notNull(),
  totalPrice: doublePrecision('total_price').notNull(),
  commissionAmount: doublePrecision('commission_amount').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const chats = pgTable('chats', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id),
  rideId: integer('ride_id').references(() => rides.id),
  senderId: integer('sender_id').references(() => users.id).notNull(),
  receiverId: integer('receiver_id').references(() => users.id).notNull(),
  message: text('message').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const commissions = pgTable('commissions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  orderId: integer('order_id').references(() => orders.id),
  rideId: integer('ride_id').references(() => rides.id),
  amount: doublePrecision('amount').notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
