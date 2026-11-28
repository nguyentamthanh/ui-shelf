import type { AppUI } from "./types";
import { cloneApps } from "./clone-sites";
import ecocycle from "./ecocycle";
import roamly from "./roamly";
import plately from "./plately";
import luma from "./luma";
import bulky from "./bulky";
import dentacare from "./dentacare";
import kage from "./kage";
import kibori from "./kibori";
import halyard from "./halyard";
import crisp from "./crisp";
import tideline from "./tideline";
import soda from "./soda";
import gravity from "./gravity";
import ascend from "./ascend";
import baseline from "./baseline";
import lumora from "./lumora";
import kimi from "./kimi";

/** Every UI in the gallery. To add one: create apps/<slug>/ and add it here. */
export const apps: AppUI[] = [...cloneApps, kimi, lumora, baseline, ascend, gravity, soda, tideline, crisp, halyard, kibori, kage, dentacare, bulky, luma, plately, roamly, ecocycle];

export const getApp = (slug: string) => apps.find((a) => a.meta.slug === slug);

export const allTags = Array.from(new Set(apps.flatMap((a) => a.meta.tags))).sort();
