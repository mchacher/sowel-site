// The registry of the Solite guide (spec 008): one entry per page, both languages, in reading order, the quick start
// first. The guide pages, the index, the Docs menu and the sitemap read it, so a page is added here once.
import type { Article } from "../articles/types.ts";
import { en as quickStartEn } from "./quick-start.en.ts";
import { fr as quickStartFr } from "./quick-start.fr.ts";
import { en as installAndRepairEn } from "./install-and-repair.en.ts";
import { fr as installAndRepairFr } from "./install-and-repair.fr.ts";
import { en as devicesAndRoomsEn } from "./devices-and-rooms.en.ts";
import { fr as devicesAndRoomsFr } from "./devices-and-rooms.fr.ts";
import { en as recipesAndModesEn } from "./recipes-and-modes.en.ts";
import { fr as recipesAndModesFr } from "./recipes-and-modes.fr.ts";
import { en as everydayEn } from "./everyday.en.ts";
import { fr as everydayFr } from "./everyday.fr.ts";
import { en as backupAndUpdatesEn } from "./backup-and-updates.en.ts";
import { fr as backupAndUpdatesFr } from "./backup-and-updates.fr.ts";
import { en as withSowelEn } from "./with-sowel.en.ts";
import { fr as withSowelFr } from "./with-sowel.fr.ts";
import { en as troubleshootingEn } from "./troubleshooting.en.ts";
import { fr as troubleshootingFr } from "./troubleshooting.fr.ts";
import { linkOf, slugOf, type ArticleEntry, type ArticleLink } from "../../lib/articles.ts";

export { slugOf };

/** In reading order: the quick start, then the parts of a box's life. */
export const guide: ArticleEntry[] = [
  { en: quickStartEn, fr: quickStartFr },
  { en: installAndRepairEn, fr: installAndRepairFr },
  { en: devicesAndRoomsEn, fr: devicesAndRoomsFr },
  { en: recipesAndModesEn, fr: recipesAndModesFr },
  { en: everydayEn, fr: everydayFr },
  { en: backupAndUpdatesEn, fr: backupAndUpdatesFr },
  { en: withSowelEn, fr: withSowelFr },
  { en: troubleshootingEn, fr: troubleshootingFr },
];

/** The index page of the guide in one language. */
export const guideIndexPath = (lang: "en" | "fr") => `/${lang}/solite/guide/`;

/** The pages of the guide in one language, in reading order: the Docs menu and the index page. */
export const guideLinks = (lang: "en" | "fr"): ArticleLink[] => guide.map((g) => linkOf(g[lang] as Article));
