import * as migration_20261025_125551_initial from './20261025_125551_initial';
import * as migration_20261026_174244_phase04_content from './20261026_174244_phase04_content';
import * as migration_20261029_104619 from './20261029_104619';
import * as migration_20261030_111822_phase06_v1_inquiries from './20261030_111822_phase06_v1_inquiries';
import * as migration_20261207_114155_admin_media_globals from './20261207_114155_admin_media_globals';
import * as migration_20261207_191518_users_roles_auth from './20261207_191518_users_roles_auth';
import * as migration_20261207_193333_article_cover from './20261207_193333_article_cover';
import * as migration_20261207_204008_media_blob_prefix from './20261207_204008_media_blob_prefix';
import * as migration_20261207_210331_service_rich_fields from './20261207_210331_service_rich_fields';

export const migrations = [
  {
    up: migration_20261025_125551_initial.up,
    down: migration_20261025_125551_initial.down,
    name: '20261025_125551_initial',
  },
  {
    up: migration_20261026_174244_phase04_content.up,
    down: migration_20261026_174244_phase04_content.down,
    name: '20261026_174244_phase04_content',
  },
  {
    up: migration_20261029_104619.up,
    down: migration_20261029_104619.down,
    name: '20261029_104619',
  },
  {
    up: migration_20261030_111822_phase06_v1_inquiries.up,
    down: migration_20261030_111822_phase06_v1_inquiries.down,
    name: '20261030_111822_phase06_v1_inquiries',
  },
  {
    up: migration_20261207_114155_admin_media_globals.up,
    down: migration_20261207_114155_admin_media_globals.down,
    name: '20261207_114155_admin_media_globals',
  },
  {
    up: migration_20261207_191518_users_roles_auth.up,
    down: migration_20261207_191518_users_roles_auth.down,
    name: '20261207_191518_users_roles_auth',
  },
  {
    up: migration_20261207_193333_article_cover.up,
    down: migration_20261207_193333_article_cover.down,
    name: '20261207_193333_article_cover',
  },
  {
    up: migration_20261207_204008_media_blob_prefix.up,
    down: migration_20261207_204008_media_blob_prefix.down,
    name: '20261207_204008_media_blob_prefix',
  },
  {
    up: migration_20261207_210331_service_rich_fields.up,
    down: migration_20261207_210331_service_rich_fields.down,
    name: '20261207_210331_service_rich_fields'
  },
];
