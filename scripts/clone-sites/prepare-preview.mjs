import { copyFile, cp, readFile, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = "public/clone-sites";
const supplements = "apps/clone-sites/assets";

for (const slug of await readdir(supplements)) {
  if (existsSync(path.join(root, slug, "index.html"))) {
    await cp(path.join(supplements, slug), path.join(root, slug), {
      recursive: true,
      force: false,
    });
  }
}

async function edit(file, transform) {
  const target = path.join(root, file);
  const before = await readFile(target, "utf8");
  const after = transform(before);
  if (after !== before) await writeFile(target, after);
}

async function prepareNoomo() {
  const icons = [
    ["d5a09caa-fd41-45ae-9bed-5e66a06c7306_flash+icon+article+(2)", "flash-article-icon"],
    ["69c7c05c-2f67-4351-89ee-1b0b9d7c41b8_article+earth+icon+(1)", "earth-article-icon"],
  ];
  const images = path.join(root, "noomo/_prismic-img/noomo-website");
  for (const [original, name] of icons) {
    await copyFile(path.join(images, original + ".png"), path.join(images, name + ".png"));
  }
  for (const api of ["all/page-1.json", "search"]) {
    await edit("noomo/_prismic/api/v2/documents/" + api, text => {
      for (const [original, name] of icons) {
        const encoded = original.replace("(", "%28").replace(")", "%29");
        text = text.replaceAll(encoded + ".png", name + ".png");
      }
      return text;
    });
  }
}

async function prepareCartier() {
  await edit("cartier/index.html", html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, tag =>
    /datadoghq-browser-agent|go-mpulse\.net|googletagmanager\.com\/gtm\.js|src="\/cartier\/(?:akam\/|5k5XCB\/|etc\.clientlibs\/clientlibs\/granite\/jquery\/granite\/csrf\.min\.js)/.test(tag) ? "" : tag));
  const client = "cartier/etc.clientlibs/richemont-car/ui/clientlibs-car/clientlib-site.2-2-1.min.js";
  await edit(client, js => js
    .replace('s.split("/").filter(Boolean)[0].split("-")[1].toUpperCase()', 'document.documentElement.dataset.websiteCode.toUpperCase()')
    .replace('function P(){var e=[i],t=(document.documentElement.getAttribute("lang")', 'function P(){if(!document.querySelector(".car-pdp")?.dataset.itemReference)return;var e=[i],t=(document.documentElement.getAttribute("lang")')
    .replace('fetch(t).then(function(e){return e.headers.get("x-geoip-country-code")})', 'Promise.resolve(document.documentElement.dataset.websiteCode)')
    .replace('fetch("".concat(n,"/api/commerce/getCustomer"),{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},credentials:"include"})', 'Promise.resolve(Response.json({customer:null}))'));
  for (const widget of ["AuthButton", "wishListButton"]) {
    await edit("cartier/static/webcomponents/" + widget + "/" + widget + ".umd.js", js =>
      js.replace("this.render(),this.fetchData()", "this.render()"));
  }
}

// Remove the original site's marketing components from both sides of React
// hydration. The Flight stream also contains length-prefixed, non-JSON data;
// rewrite only the JSON layout record carrying these components.
function cleanMetaLayout(html) {
  return html.replace(/<noscript><img[^>]*px\.ads\.linkedin\.com[^>]*><\/noscript>/g, "")
    .replace(/self\.__next_f\.push\((\[1,[\s\S]*?\])\)<\/script>/g, (tag, encoded) => {
      if (!encoded.includes("linkedin-tracking")) return tag;
      const [kind, payload] = JSON.parse(encoded);
      const cleaned = payload.split("\n").map(line => {
        if (!line.includes("linkedin-tracking")) return line;
        const offset = line.indexOf(":") + 1;
        const record = JSON.parse(line.slice(offset), (_, node) => {
          if (Array.isArray(node) && node[0] === "$") {
            const props = node[3];
            if (props?.id === "linkedin-tracking" || props?.gtmId || props?.src?.startsWith?.("https://cmp.osano.com/") ||
                (node[1] === "noscript" && props?.dangerouslySetInnerHTML?.__html?.includes("px.ads.linkedin.com"))) return null;
          }
          return node;
        });
        return line.slice(0, offset) + JSON.stringify(record);
      }).join("\n");
      return "self.__next_f.push(" + JSON.stringify([kind, cleaned]).replaceAll("<", "\\u003c") + ")</script>";
    });
}

async function prepareMetaMask() {
  const chunks = "metamask/_next/static/chunks/";
  await edit("metamask/index.html", cleanMetaLayout);
  await edit(chunks + "8057-021c103da2b5bc31.js", js => js.replace(
    "if(!function(){try{return window.top?.location.href!==window.location.href}catch{return!0}}())return this.liveUpdatesEnabled=!1,Promise.resolve(null);",
    "return this.liveUpdatesEnabled=!1,Promise.resolve(null);"));
  await edit(chunks + "629-6c0329dc5b26f867.js", js => js.replace(
    "function c(t){return r.createElement(r.Suspense,{fallback:null},r.createElement(u,{...t}))}",
    "function c(){return null}"));
}

for (const [slug, prepare] of [["noomo", prepareNoomo], ["cartier", prepareCartier], ["metamask", prepareMetaMask]]) {
  if (existsSync(path.join(root, slug, "index.html"))) await prepare();
}
