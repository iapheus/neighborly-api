import { relations } from "drizzle-orm/relations";
import { apartments, users, messages, staffDetails, payments } from "./schema";

export const usersRelations = relations(users, ({one, many}) => ({
	apartment: one(apartments, {
		fields: [users.apartmentId],
		references: [apartments.id],
		relationName: "users_apartmentId_apartments_id"
	}),
	apartments_ownerId: many(apartments, {
		relationName: "apartments_ownerId_users_id"
	}),
	apartments_tenantId: many(apartments, {
		relationName: "apartments_tenantId_users_id"
	}),
	messages_senderId: many(messages, {
		relationName: "messages_senderId_users_id"
	}),
	messages_recipientUserId: many(messages, {
		relationName: "messages_recipientUserId_users_id"
	}),
	staffDetails: many(staffDetails),
	payments: many(payments),
}));

export const apartmentsRelations = relations(apartments, ({one, many}) => ({
	users: many(users, {
		relationName: "users_apartmentId_apartments_id"
	}),
	user_ownerId: one(users, {
		fields: [apartments.ownerId],
		references: [users.id],
		relationName: "apartments_ownerId_users_id"
	}),
	user_tenantId: one(users, {
		fields: [apartments.tenantId],
		references: [users.id],
		relationName: "apartments_tenantId_users_id"
	}),
	payments: many(payments),
}));

export const messagesRelations = relations(messages, ({one}) => ({
	user_senderId: one(users, {
		fields: [messages.senderId],
		references: [users.id],
		relationName: "messages_senderId_users_id"
	}),
	user_recipientUserId: one(users, {
		fields: [messages.recipientUserId],
		references: [users.id],
		relationName: "messages_recipientUserId_users_id"
	}),
}));

export const staffDetailsRelations = relations(staffDetails, ({one}) => ({
	user: one(users, {
		fields: [staffDetails.userId],
		references: [users.id]
	}),
}));

export const paymentsRelations = relations(payments, ({one}) => ({
	user: one(users, {
		fields: [payments.userId],
		references: [users.id]
	}),
	apartment: one(apartments, {
		fields: [payments.apartmentId],
		references: [apartments.id]
	}),
}));