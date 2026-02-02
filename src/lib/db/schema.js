import { pgTable, bigserial, varchar, timestamp, foreignKey, bigint, numeric, date, text, integer, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const ukuranEnum = pgEnum("ukuran_enum", ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'])
export const userRole = pgEnum("user_role", ['owner', 'admin', 'costumer'])


export const users = pgTable("users", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	name: varchar(),
	email: varchar(),
	role: userRole(),
	password: varchar(),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
});

export const lokasi = pgTable("lokasi", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	daerah: varchar(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_lokasi_user"
		}),
]);

export const category = pgTable("category", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	bajuSleeveless: varchar("baju_sleeveless"),
	bajuShortSleeves: varchar("baju_short_sleeves"),
	celana: varchar(),
	topi: varchar(),
	kaosKaki: varchar("kaos_kaki"),
	runningBelt: varchar("running_belt"),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_category_user"
		}),
]);

export const product = pgTable("product", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	categoryId: bigint("category_id", { mode: "number" }),
	nama: varchar(),
	stock: numeric({ precision: 10, scale:  2 }),
	ukuran: ukuranEnum(),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.categoryId],
			foreignColumns: [category.id],
			name: "fk_product_category"
		}),
]);

export const items = pgTable("items", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	name: varchar(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	productId: bigint("product_id", { mode: "number" }),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.productId],
			foreignColumns: [product.id],
			name: "items_product_id_fkey"
		}),
]);

export const keranjang = pgTable("keranjang", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	itemId: bigint("item_id", { mode: "number" }),
	createdAt: timestamp("created_at", { mode: 'string' }),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.itemId],
			foreignColumns: [items.id],
			name: "fk_keranjang_item"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_keranjang_user"
		}),
]);

export const reports = pgTable("reports", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	reportDate: date("report_date"),
	note: text(),
	createdAt: timestamp("created_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_reports_user"
		}),
]);

export const payment = pgTable("payment", {
	id: bigserial({ mode: "bigint" }).primaryKey().notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	userId: bigint("user_id", { mode: "number" }),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	itemsId: bigint("items_id", { mode: "number" }),
	noResi: integer("no_resi"),
	createdAt: timestamp("created_at", { mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.itemsId],
			foreignColumns: [items.id],
			name: "fk_payment_items"
		}),
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "fk_payment_user"
		}),
]);
