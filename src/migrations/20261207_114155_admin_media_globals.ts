import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_about_page_principles_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum_about_page_team_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum_contact_page_channels_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum_careers_page_values_icon" AS ENUM('ai', 'care', 'chat', 'clock', 'code', 'commerce', 'compass', 'design', 'file', 'git', 'globe', 'handshake', 'layers', 'mail', 'mobile', 'pen-tool', 'rocket', 'spark', 'users', 'web');
  CREATE TYPE "public"."enum_site_settings_socials_platform" AS ENUM('LinkedIn', 'GitHub', 'X', 'Instagram', 'Facebook', 'YouTube', 'Dribbble', 'Behance', 'Upwork', 'Clutch', 'Other');
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"credit" varchar,
  	"rights_confirmed" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar
  );
  
  CREATE TABLE "homepage_hero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_kinetic_top" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_kinetic_bottom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"day" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"duration" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_commitments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_plans_includes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL,
  	"cadence" varchar NOT NULL,
  	"featured" boolean,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_headline" varchar DEFAULT 'Software that earns its keep.',
  	"hero_lede" varchar DEFAULT 'Senior designers and engineers building web, mobile and AI products.',
  	"hero_primary" varchar DEFAULT 'Start a project',
  	"hero_secondary" varchar DEFAULT 'How we work',
  	"services_heading_title" varchar DEFAULT 'Six ways we help you ship.',
  	"services_heading_lede" varchar DEFAULT 'Pick one, or let us combine them. Every engagement starts with a free call and a fixed quote.',
  	"manifesto" varchar DEFAULT 'We take on a few projects at a time. Every one gets a [written quote,] a [working link every Friday,] and a [clean handover] of code, designs and accounts when it ships.',
  	"week_heading_title" varchar DEFAULT 'A week on a Codedway project.',
  	"week_heading_lede" varchar DEFAULT 'The same rhythm from the first week to launch.',
  	"process_heading_title" varchar DEFAULT 'How a project runs.',
  	"process_heading_lede" varchar DEFAULT 'Four stages, the same every time, so you always know what happens next and what it costs.',
  	"work_title" varchar DEFAULT 'Work that is out in the world.',
  	"voices_heading_title" varchar DEFAULT 'In their words.',
  	"voices_heading_lede" varchar DEFAULT 'Founders and teams on what it was like to build with us.',
  	"show_pricing" boolean DEFAULT false,
  	"pricing_heading_title" varchar DEFAULT 'Clear prices, agreed up front.',
  	"pricing_heading_lede" varchar DEFAULT 'Starting points for planning. Your fixed quote follows a free scoping call.',
  	"faq_title" varchar DEFAULT 'Questions clients ask first.',
  	"closing_title" varchar DEFAULT 'Have something to build?',
  	"closing_lede" varchar DEFAULT 'Tell us about it.',
  	"closing_button" varchar DEFAULT 'Start a project',
  	"show_layers" boolean DEFAULT true,
  	"show_kinetic" boolean DEFAULT true,
  	"show_manifesto" boolean DEFAULT true,
  	"show_week" boolean DEFAULT true,
  	"show_journal" boolean DEFAULT true,
  	"show_game" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_page_principles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_about_page_principles_icon" DEFAULT 'spark' NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_about_page_team_icon" DEFAULT 'spark' NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'A small studio that ships.',
  	"hero_lede" varchar DEFAULT 'Codedway is a remote-first software studio in Pakistan that designs and builds web apps, mobile apps and AI features for startups and growing businesses worldwide.',
  	"hero_video_id" integer,
  	"hero_poster_id" integer,
  	"principles_heading_title" varchar DEFAULT 'What we believe.',
  	"principles_heading_lede" varchar DEFAULT 'Four habits that shape every project, whatever its size.',
  	"statement_title" varchar DEFAULT 'Why we exist',
  	"statement" varchar DEFAULT 'Too many software projects end with a missed deadline, a surprise invoice and code the client cannot get back. Codedway is set up so none of those can happen to you.',
  	"team_heading_title" varchar DEFAULT 'Who you work with.',
  	"team_heading_lede" varchar DEFAULT 'Every project is staffed by the same four roles, sized to the work.',
  	"how_heading_title" varchar DEFAULT 'How we work with you.',
  	"how_heading_lede" varchar DEFAULT 'Senior people on every project, written scope before any code, and a working preview every week.',
  	"stack_heading_title" varchar DEFAULT 'Tools we know well.',
  	"stack_heading_lede" varchar DEFAULT 'We pick boring, well-supported technology so your product is easy to hire for and maintain.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_page_channels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_contact_page_channels_icon" DEFAULT 'spark' NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_checklist" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Let’s talk about your project.',
  	"hero_lede" varchar DEFAULT 'Tell us what you are building. A real person replies within one business day, usually with a time for a free 30‑minute call.',
  	"channels_heading_title" varchar DEFAULT 'Other ways to reach us.',
  	"channels_heading_lede" varchar DEFAULT 'The form is quickest, but any of these reaches the same people.',
  	"checklist_title" varchar DEFAULT 'What helps us quote fast.',
  	"questions_title" varchar DEFAULT 'Before you write.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "careers_page_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_careers_page_values_icon" DEFAULT 'spark' NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "careers_page_hiring_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"duration" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "careers_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Build useful software with us.',
  	"hero_lede" varchar DEFAULT 'Real openings only, each with the role, location and application deadline written down.',
  	"hero_video_id" integer,
  	"hero_poster_id" integer,
  	"values_heading_title" varchar DEFAULT 'How we work together.',
  	"values_heading_lede" varchar DEFAULT 'What working at Codedway looks like day to day.',
  	"empty_state_title" varchar DEFAULT 'No open roles right now.',
  	"empty_state_lede" varchar DEFAULT 'When a role opens it appears here with the full description and how to apply. Until then you are welcome to introduce yourself by email.',
  	"hiring_heading_title" varchar DEFAULT 'How hiring works.',
  	"hiring_heading_lede" varchar DEFAULT 'Four steps, each with a clear next date, so you are never left guessing.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_languages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Codedway',
  	"email" varchar DEFAULT 'codedwayofficial@gmail.com',
  	"tagline" varchar DEFAULT 'A senior product studio for web, mobile and AI software.',
  	"description" varchar DEFAULT 'Codedway is a remote-first software studio in Pakistan that designs and builds web apps, mobile apps and AI features for startups and growing businesses worldwide.',
  	"country" varchar DEFAULT 'Pakistan',
  	"response_time" varchar DEFAULT 'within one business day',
  	"working_hours" varchar DEFAULT 'Monday to Friday, 10:00 to 19:00 PKT',
  	"seo_title" varchar DEFAULT 'Codedway — Web, mobile and AI software studio in Pakistan',
  	"seo_description" varchar DEFAULT 'Codedway designs and builds web apps, mobile apps, e-commerce stores and AI features for startups and growing businesses. Fixed quotes, weekly previews, and you own the code.',
  	"og_image_id" integer,
  	"announcement_enabled" boolean DEFAULT false,
  	"announcement" varchar DEFAULT 'Booking new projects',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "homepage_hero_facts" ADD CONSTRAINT "homepage_hero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_kinetic_top" ADD CONSTRAINT "homepage_kinetic_top_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_kinetic_bottom" ADD CONSTRAINT "homepage_kinetic_bottom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_week" ADD CONSTRAINT "homepage_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_steps" ADD CONSTRAINT "homepage_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_commitments" ADD CONSTRAINT "homepage_commitments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_plans_includes" ADD CONSTRAINT "homepage_plans_includes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_plans" ADD CONSTRAINT "homepage_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_faqs" ADD CONSTRAINT "homepage_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_principles" ADD CONSTRAINT "about_page_principles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page_team" ADD CONSTRAINT "about_page_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_page" ADD CONSTRAINT "about_page_hero_poster_id_media_id_fk" FOREIGN KEY ("hero_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page_channels" ADD CONSTRAINT "contact_page_channels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_checklist" ADD CONSTRAINT "contact_page_checklist_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page_questions" ADD CONSTRAINT "contact_page_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page_values" ADD CONSTRAINT "careers_page_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page_hiring_steps" ADD CONSTRAINT "careers_page_hiring_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."careers_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "careers_page" ADD CONSTRAINT "careers_page_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "careers_page" ADD CONSTRAINT "careers_page_hero_poster_id_media_id_fk" FOREIGN KEY ("hero_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_languages" ADD CONSTRAINT "site_settings_languages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_socials" ADD CONSTRAINT "site_settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "homepage_hero_facts_order_idx" ON "homepage_hero_facts" USING btree ("_order");
  CREATE INDEX "homepage_hero_facts_parent_id_idx" ON "homepage_hero_facts" USING btree ("_parent_id");
  CREATE INDEX "homepage_kinetic_top_order_idx" ON "homepage_kinetic_top" USING btree ("_order");
  CREATE INDEX "homepage_kinetic_top_parent_id_idx" ON "homepage_kinetic_top" USING btree ("_parent_id");
  CREATE INDEX "homepage_kinetic_bottom_order_idx" ON "homepage_kinetic_bottom" USING btree ("_order");
  CREATE INDEX "homepage_kinetic_bottom_parent_id_idx" ON "homepage_kinetic_bottom" USING btree ("_parent_id");
  CREATE INDEX "homepage_week_order_idx" ON "homepage_week" USING btree ("_order");
  CREATE INDEX "homepage_week_parent_id_idx" ON "homepage_week" USING btree ("_parent_id");
  CREATE INDEX "homepage_steps_order_idx" ON "homepage_steps" USING btree ("_order");
  CREATE INDEX "homepage_steps_parent_id_idx" ON "homepage_steps" USING btree ("_parent_id");
  CREATE INDEX "homepage_commitments_order_idx" ON "homepage_commitments" USING btree ("_order");
  CREATE INDEX "homepage_commitments_parent_id_idx" ON "homepage_commitments" USING btree ("_parent_id");
  CREATE INDEX "homepage_plans_includes_order_idx" ON "homepage_plans_includes" USING btree ("_order");
  CREATE INDEX "homepage_plans_includes_parent_id_idx" ON "homepage_plans_includes" USING btree ("_parent_id");
  CREATE INDEX "homepage_plans_order_idx" ON "homepage_plans" USING btree ("_order");
  CREATE INDEX "homepage_plans_parent_id_idx" ON "homepage_plans" USING btree ("_parent_id");
  CREATE INDEX "homepage_faqs_order_idx" ON "homepage_faqs" USING btree ("_order");
  CREATE INDEX "homepage_faqs_parent_id_idx" ON "homepage_faqs" USING btree ("_parent_id");
  CREATE INDEX "about_page_principles_order_idx" ON "about_page_principles" USING btree ("_order");
  CREATE INDEX "about_page_principles_parent_id_idx" ON "about_page_principles" USING btree ("_parent_id");
  CREATE INDEX "about_page_team_order_idx" ON "about_page_team" USING btree ("_order");
  CREATE INDEX "about_page_team_parent_id_idx" ON "about_page_team" USING btree ("_parent_id");
  CREATE INDEX "about_page_hero_video_idx" ON "about_page" USING btree ("hero_video_id");
  CREATE INDEX "about_page_hero_poster_idx" ON "about_page" USING btree ("hero_poster_id");
  CREATE INDEX "contact_page_channels_order_idx" ON "contact_page_channels" USING btree ("_order");
  CREATE INDEX "contact_page_channels_parent_id_idx" ON "contact_page_channels" USING btree ("_parent_id");
  CREATE INDEX "contact_page_checklist_order_idx" ON "contact_page_checklist" USING btree ("_order");
  CREATE INDEX "contact_page_checklist_parent_id_idx" ON "contact_page_checklist" USING btree ("_parent_id");
  CREATE INDEX "contact_page_questions_order_idx" ON "contact_page_questions" USING btree ("_order");
  CREATE INDEX "contact_page_questions_parent_id_idx" ON "contact_page_questions" USING btree ("_parent_id");
  CREATE INDEX "careers_page_values_order_idx" ON "careers_page_values" USING btree ("_order");
  CREATE INDEX "careers_page_values_parent_id_idx" ON "careers_page_values" USING btree ("_parent_id");
  CREATE INDEX "careers_page_hiring_steps_order_idx" ON "careers_page_hiring_steps" USING btree ("_order");
  CREATE INDEX "careers_page_hiring_steps_parent_id_idx" ON "careers_page_hiring_steps" USING btree ("_parent_id");
  CREATE INDEX "careers_page_hero_video_idx" ON "careers_page" USING btree ("hero_video_id");
  CREATE INDEX "careers_page_hero_poster_idx" ON "careers_page" USING btree ("hero_poster_id");
  CREATE INDEX "site_settings_languages_order_idx" ON "site_settings_languages" USING btree ("_order");
  CREATE INDEX "site_settings_languages_parent_id_idx" ON "site_settings_languages" USING btree ("_parent_id");
  CREATE INDEX "site_settings_socials_order_idx" ON "site_settings_socials" USING btree ("_order");
  CREATE INDEX "site_settings_socials_parent_id_idx" ON "site_settings_socials" USING btree ("_parent_id");
  CREATE INDEX "site_settings_og_image_idx" ON "site_settings" USING btree ("og_image_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_hero_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_kinetic_top" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_kinetic_bottom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_week" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_commitments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_plans_includes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_principles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page_team" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "about_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_page_channels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_page_checklist" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_page_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "careers_page_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "careers_page_hiring_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "careers_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_languages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_socials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media" CASCADE;
  DROP TABLE "homepage_hero_facts" CASCADE;
  DROP TABLE "homepage_kinetic_top" CASCADE;
  DROP TABLE "homepage_kinetic_bottom" CASCADE;
  DROP TABLE "homepage_week" CASCADE;
  DROP TABLE "homepage_steps" CASCADE;
  DROP TABLE "homepage_commitments" CASCADE;
  DROP TABLE "homepage_plans_includes" CASCADE;
  DROP TABLE "homepage_plans" CASCADE;
  DROP TABLE "homepage_faqs" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "about_page_principles" CASCADE;
  DROP TABLE "about_page_team" CASCADE;
  DROP TABLE "about_page" CASCADE;
  DROP TABLE "contact_page_channels" CASCADE;
  DROP TABLE "contact_page_checklist" CASCADE;
  DROP TABLE "contact_page_questions" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "careers_page_values" CASCADE;
  DROP TABLE "careers_page_hiring_steps" CASCADE;
  DROP TABLE "careers_page" CASCADE;
  DROP TABLE "site_settings_languages" CASCADE;
  DROP TABLE "site_settings_socials" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";
  
  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  DROP TYPE "public"."enum_about_page_principles_icon";
  DROP TYPE "public"."enum_about_page_team_icon";
  DROP TYPE "public"."enum_contact_page_channels_icon";
  DROP TYPE "public"."enum_careers_page_values_icon";
  DROP TYPE "public"."enum_site_settings_socials_platform";`)
}
