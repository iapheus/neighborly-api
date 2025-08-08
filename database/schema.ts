import { pgTable, type AnyPgColumn, foreignKey, unique, check, serial, text, integer, boolean, timestamp, time, date, numeric } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	fullName: text("full_name").notNull(),
	email: text(),
	password: text().notNull(),
	phone: text().notNull(),
	role: text().notNull(),
	subRole: text("sub_role"),
	apartmentId: integer("apartment_id"),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.apartmentId],
			foreignColumns: [apartments.id],
			name: "fk_users_apartment"
		}),
	unique("users_phone_key").on(table.phone),
	check("users_role_check", sql`role = ANY (ARRAY['owner'::text, 'tenant'::text, 'manager'::text, 'staff'::text])`),
	check("users_sub_role_check", sql`sub_role = ANY (ARRAY['cleaner'::text, 'security'::text, 'technician'::text])`),
]);

export const apartments = pgTable("apartments", {
	id: serial().primaryKey().notNull(),
	block: text().notNull(),
	number: integer().notNull(),
	floor: integer().notNull(),
	ownerId: integer("owner_id").notNull(),
	tenantId: integer("tenant_id"),
	isOccupied: boolean("is_occupied").default(false).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.ownerId],
			foreignColumns: [users.id],
			name: "apartments_owner_id_fkey"
		}),
	foreignKey({
			columns: [table.tenantId],
			foreignColumns: [users.id],
			name: "apartments_tenant_id_fkey"
		}),
]);

export const messages = pgTable("messages", {
	id: serial().primaryKey().notNull(),
	senderId: integer("sender_id").notNull(),
	recipientUserId: integer("recipient_user_id"),
	recipientRole: text("recipient_role"),
	body: text().notNull(),
	sentAt: timestamp("sent_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.senderId],
			foreignColumns: [users.id],
			name: "messages_sender_id_fkey"
		}),
	foreignKey({
			columns: [table.recipientUserId],
			foreignColumns: [users.id],
			name: "messages_recipient_user_id_fkey"
		}),
	check("messages_check", sql`((recipient_user_id IS NOT NULL) AND (recipient_role IS NULL)) OR ((recipient_user_id IS NULL) AND (recipient_role IS NOT NULL))`),
]);

export const staffDetails = pgTable("staff_details", {
	userId: integer("user_id").primaryKey().notNull(),
	shiftStart: time("shift_start").notNull(),
	shiftEnd: time("shift_end").notNull(),
	assignedArea: text("assigned_area").notNull(),
	employmentStartDate: date("employment_start_date").notNull(),
	employmentEndDate: date("employment_end_date"),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "staff_details_user_id_fkey"
		}),
]);

export const payments = pgTable("payments", {
	id: serial().primaryKey().notNull(),
	userId: integer("user_id").notNull(),
	apartmentId: integer("apartment_id").notNull(),
	amount: numeric({ precision: 10, scale:  2 }).notNull(),
	dueDate: date("due_date").notNull(),
	paidDate: date("paid_date"),
	status: text().notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).default(sql`CURRENT_TIMESTAMP`).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "payments_user_id_fkey"
		}),
	foreignKey({
			columns: [table.apartmentId],
			foreignColumns: [apartments.id],
			name: "payments_apartment_id_fkey"
		}),
	check("payments_status_check", sql`status = ANY (ARRAY['paid'::text, 'pending'::text, 'late'::text])`),
]);
