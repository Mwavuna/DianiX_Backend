CREATE TYPE "public"."ip_status" AS ENUM('ASSIGNED', 'UNASSIGNED');--> statement-breakpoint
CREATE TABLE "ip_addresses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"ip_address" varchar(45) NOT NULL,
	"status" "ip_status" DEFAULT 'UNASSIGNED' NOT NULL,
	"owner_name" varchar(255),
	"syn_number" varchar(255),
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ip_addresses_ip_address_unique" UNIQUE("ip_address")
);
