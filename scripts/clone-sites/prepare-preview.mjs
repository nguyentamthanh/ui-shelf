import {readFile, writeFile} from "node:fs/promises";

// This read-only capture has no Contentful editor parent. Use the SDK's
// standalone path even when the gallery embeds the page.
const chunk = "public/clone-sites/metamask/_next/static/chunks/8057-021c103da2b5bc31.js";
const standalone = "if(!function(){try{return window.top?.location.href!==window.location.href}catch{return!0}}())return this.liveUpdatesEnabled=!1,Promise.resolve(null);";
const content = await readFile(chunk, "utf8");
if (!content.includes(standalone)) throw new Error("MetaMask editor detection changed");
await writeFile(chunk, content.replace(standalone, "return this.liveUpdatesEnabled=!1,Promise.resolve(null);"));
