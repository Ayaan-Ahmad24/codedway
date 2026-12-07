import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_services_examples_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum_services_icon" AS ENUM('web', 'mobile', 'design', 'ai', 'commerce', 'care');
  CREATE TYPE "public"."enum_services_menu_group" AS ENUM('build', 'grow');
  CREATE TYPE "public"."enum__services_v_version_examples_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum__services_v_version_icon" AS ENUM('web', 'mobile', 'design', 'ai', 'commerce', 'care');
  CREATE TYPE "public"."enum__services_v_version_menu_group" AS ENUM('build', 'grow');
  CREATE TABLE "services_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"fix" varchar
  );
  
  CREATE TABLE "services_examples" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_services_examples_icon" DEFAULT 'spark',
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_phases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"duration" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "services_handover" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "services_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "_services_v_version_outcomes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_problems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"problem" varchar,
  	"fix" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_examples" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__services_v_version_examples_icon" DEFAULT 'spark',
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_phases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"duration" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_handover" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  ALTER TABLE "services" ADD COLUMN "headline" varchar;
  ALTER TABLE "services" ADD COLUMN "icon" "enum_services_icon" DEFAULT 'web';
  ALTER TABLE "services" ADD COLUMN "timeline" varchar;
  ALTER TABLE "services" ADD COLUMN "menu_group" "enum_services_menu_group" DEFAULT 'build';
  ALTER TABLE "services" ADD COLUMN "menu_text" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_headline" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_icon" "enum__services_v_version_icon" DEFAULT 'web';
  ALTER TABLE "_services_v" ADD COLUMN "version_timeline" varchar;
  ALTER TABLE "_services_v" ADD COLUMN "version_menu_group" "enum__services_v_version_menu_group" DEFAULT 'build';
  ALTER TABLE "_services_v" ADD COLUMN "version_menu_text" varchar;
  ALTER TABLE "services_outcomes" ADD CONSTRAINT "services_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_problems" ADD CONSTRAINT "services_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_examples" ADD CONSTRAINT "services_examples_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_phases" ADD CONSTRAINT "services_phases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_handover" ADD CONSTRAINT "services_handover_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_tools" ADD CONSTRAINT "services_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_outcomes" ADD CONSTRAINT "_services_v_version_outcomes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_problems" ADD CONSTRAINT "_services_v_version_problems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_examples" ADD CONSTRAINT "_services_v_version_examples_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_phases" ADD CONSTRAINT "_services_v_version_phases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_handover" ADD CONSTRAINT "_services_v_version_handover_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_tools" ADD CONSTRAINT "_services_v_version_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_outcomes_order_idx" ON "services_outcomes" USING btree ("_order");
  CREATE INDEX "services_outcomes_parent_id_idx" ON "services_outcomes" USING btree ("_parent_id");
  CREATE INDEX "services_problems_order_idx" ON "services_problems" USING btree ("_order");
  CREATE INDEX "services_problems_parent_id_idx" ON "services_problems" USING btree ("_parent_id");
  CREATE INDEX "services_examples_order_idx" ON "services_examples" USING btree ("_order");
  CREATE INDEX "services_examples_parent_id_idx" ON "services_examples" USING btree ("_parent_id");
  CREATE INDEX "services_phases_order_idx" ON "services_phases" USING btree ("_order");
  CREATE INDEX "services_phases_parent_id_idx" ON "services_phases" USING btree ("_parent_id");
  CREATE INDEX "services_handover_order_idx" ON "services_handover" USING btree ("_order");
  CREATE INDEX "services_handover_parent_id_idx" ON "services_handover" USING btree ("_parent_id");
  CREATE INDEX "services_tools_order_idx" ON "services_tools" USING btree ("_order");
  CREATE INDEX "services_tools_parent_id_idx" ON "services_tools" USING btree ("_parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id");
  CREATE INDEX "_services_v_version_outcomes_order_idx" ON "_services_v_version_outcomes" USING btree ("_order");
  CREATE INDEX "_services_v_version_outcomes_parent_id_idx" ON "_services_v_version_outcomes" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_problems_order_idx" ON "_services_v_version_problems" USING btree ("_order");
  CREATE INDEX "_services_v_version_problems_parent_id_idx" ON "_services_v_version_problems" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_examples_order_idx" ON "_services_v_version_examples" USING btree ("_order");
  CREATE INDEX "_services_v_version_examples_parent_id_idx" ON "_services_v_version_examples" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_phases_order_idx" ON "_services_v_version_phases" USING btree ("_order");
  CREATE INDEX "_services_v_version_phases_parent_id_idx" ON "_services_v_version_phases" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_handover_order_idx" ON "_services_v_version_handover" USING btree ("_order");
  CREATE INDEX "_services_v_version_handover_parent_id_idx" ON "_services_v_version_handover" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_tools_order_idx" ON "_services_v_version_tools" USING btree ("_order");
  CREATE INDEX "_services_v_version_tools_parent_id_idx" ON "_services_v_version_tools" USING btree ("_parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_services_id_idx" ON "_services_v_rels" USING btree ("services_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "services_outcomes" CASCADE;
  DROP TABLE "services_problems" CASCADE;
  DROP TABLE "services_examples" CASCADE;
  DROP TABLE "services_phases" CASCADE;
  DROP TABLE "services_handover" CASCADE;
  DROP TABLE "services_tools" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_outcomes" CASCADE;
  DROP TABLE "_services_v_version_problems" CASCADE;
  DROP TABLE "_services_v_version_examples" CASCADE;
  DROP TABLE "_services_v_version_phases" CASCADE;
  DROP TABLE "_services_v_version_handover" CASCADE;
  DROP TABLE "_services_v_version_tools" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  ALTER TABLE "services" DROP COLUMN "headline";
  ALTER TABLE "services" DROP COLUMN "icon";
  ALTER TABLE "services" DROP COLUMN "timeline";
  ALTER TABLE "services" DROP COLUMN "menu_group";
  ALTER TABLE "services" DROP COLUMN "menu_text";
  ALTER TABLE "_services_v" DROP COLUMN "version_headline";
  ALTER TABLE "_services_v" DROP COLUMN "version_icon";
  ALTER TABLE "_services_v" DROP COLUMN "version_timeline";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_group";
  ALTER TABLE "_services_v" DROP COLUMN "version_menu_text";
  DROP TYPE "public"."enum_services_examples_icon";
  DROP TYPE "public"."enum_services_icon";
  DROP TYPE "public"."enum_services_menu_group";
  DROP TYPE "public"."enum__services_v_version_examples_icon";
  DROP TYPE "public"."enum__services_v_version_icon";
  DROP TYPE "public"."enum__services_v_version_menu_group";`)
}
