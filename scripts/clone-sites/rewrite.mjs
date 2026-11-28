import catalog from '../../apps/clone-sites/catalog.json' with { type: 'json' };
const slugs = catalog.map(([slug]) => slug);
function prefixUrl(prefix, url) {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  if (url === prefix || url.startsWith(prefix + "/")) return url;
  for (const name of slugs) {
    const mount = "/" + name;
    if (mount !== prefix && (url === mount || url.startsWith(mount + "/"))) return url;
  }
  if (url === "/") return prefix + "/";
  return prefix + url;
}

function prefixSrcset(prefix, value) {
  return value
    .split(",")
    .map((part) => {
      const bits = part.trim().split(/\s+/);
      if (!bits[0]) return part;
      bits[0] = prefixUrl(prefix, bits[0]);
      return bits.join(" ");
    })
    .join(", ");
}

function rewriteCssUrls(text, prefix) {
  return text.replace(/url\(\s*(['"]?)(\/(?!\/)[^)'"\s]+)\1\s*\)/g, (match, quote, url) => {
    const next = prefixUrl(prefix, url);
    if (next === url) return match;
    return `url(${quote}${next}${quote})`;
  });
}

function bootSource(prefix) {
  return `(()=>{const P=${JSON.stringify(prefix)};const mounts=${JSON.stringify(slugs.map((name) => "/" + name))};
if(location.pathname===P+"/index.html")history.replaceState(history.state,"",P+"/"+location.search+location.hash);
function map(u){if(typeof u!=="string"||u==="")return u;let origin="";let abs=u;if(u.startsWith(location.origin)){origin=location.origin;abs=u.slice(location.origin.length)||"/";}else if(!u.startsWith("/")||u.startsWith("//"))return u;if(abs==="/")return origin+P+"/";for(const m of mounts){if(abs===m||abs.startsWith(m+"/"))return u;}return origin+P+abs;}
function mapHist(u){if(u==null||typeof u!=="string")return u;if(u.startsWith("#")||u.startsWith("?"))return u;if(u.startsWith("/")||u.startsWith("http://")||u.startsWith("https://")||u.startsWith("//"))return map(u);const q=u.indexOf("?");const path=q<0?u:u.slice(0,q);const query=q<0?"":u.slice(q);if(path===""||path==="/")return P+"/"+query;return P+"/"+path.replace(/^\\//,"")+query;}
const ofetch=window.fetch;window.fetch=function(input,init){if(typeof input==="string")input=map(input);else if(input&&typeof input.url==="string"){const next=map(input.url);if(next!==input.url)input=new Request(next,input);}return ofetch.call(this,input,init);};
const OW=window.Worker;window.Worker=function(url,opts){if(typeof url==="string")url=map(url);else if(url&&typeof url.href==="string")url=map(url.href);return new OW(url,opts);};
const oopen=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(method,url,...rest){return oopen.call(this,method,map(String(url)),...rest);};
const opush=history.pushState,oreplace=history.replaceState;history.pushState=function(state,title,url){return opush.call(this,state,title,url==null?url:mapHist(String(url)));};history.replaceState=function(state,title,url){return oreplace.call(this,state,title,url==null?url:mapHist(String(url)));};
function textUrl(value){if(typeof value==="string")return value;if(value==null)return null;const text=String(value);return text.startsWith("http://")||text.startsWith("https://")||text.startsWith("/")?text:null;}
function hook(proto,prop){const desc=Object.getOwnPropertyDescriptor(proto,prop);if(!desc||!desc.set||!desc.get)return;Object.defineProperty(proto,prop,{configurable:true,enumerable:desc.enumerable,get:desc.get,set(value){const text=textUrl(value);desc.set.call(this,text==null?value:map(text));}});}
for(const [Ctor,prop] of [[HTMLImageElement,"src"],[HTMLScriptElement,"src"],[HTMLSourceElement,"src"],[HTMLMediaElement,"src"],[HTMLAnchorElement,"href"],[HTMLLinkElement,"href"]]){if(typeof Ctor!=="undefined")hook(Ctor.prototype,prop);}
function mapSet(value){if(typeof value!=="string")return value;return value.split(",").map(part=>{const bits=part.trim().split(/\\s+/);if(bits[0])bits[0]=map(bits[0]);return bits.join(" ");}).join(", ");}
for(const Ctor of [HTMLImageElement,HTMLSourceElement]){if(typeof Ctor==="undefined")continue;const desc=Object.getOwnPropertyDescriptor(Ctor.prototype,"srcset");if(!desc||!desc.set||!desc.get)continue;Object.defineProperty(Ctor.prototype,"srcset",{configurable:true,enumerable:desc.enumerable,get:desc.get,set(value){desc.set.call(this,mapSet(value));}});}
const oset=Element.prototype.setAttribute;Element.prototype.setAttribute=function(name,value){const key=String(name).toLowerCase();const text=textUrl(value);if(text!=null&&(key==="src"||key==="href"||key==="poster"||key==="data-src"||key==="xlink:href"||key==="data-desktop-src"||key==="data-mobile-src"))value=map(text);else if(typeof value==="string"&&(key==="srcset"||key==="imagesrcset"||key==="data-srcset"))value=mapSet(value);return oset.call(this,name,value);};
function rewriteFragment(html){if(typeof html!=="string"||html.indexOf("/")<0)return html;return html.replace(/\\s((?:xlink:)?(?:href|src|poster|data-src))=(["'])([^"']*)\\2/gi,(m,attr,q,url)=>" "+attr+"="+q+map(url)+q).replace(/url\\(\\s*(['"]?)(\\/(?!\\/)[^)'"\\s]+)\\1\\s*\\)/g,(m,q,url)=>"url("+q+map(url)+q+")");}
for(const proto of [Element.prototype,HTMLElement.prototype]){const desc=Object.getOwnPropertyDescriptor(proto,"innerHTML");if(!desc||!desc.set||!desc.get)continue;Object.defineProperty(proto,"innerHTML",{configurable:true,enumerable:desc.enumerable,get:desc.get,set(value){desc.set.call(this,rewriteFragment(value));}});}
const oinsert=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(position,html){return oinsert.call(this,position,rewriteFragment(html));};
})();`;
}

function rewriteHtml(text, prefix) {
  text = text.replace(/<base\s+href=(["'])\/\1/gi, `<base href="${prefix}/"`);
  text = text.replace(/\s((?:data-)?(?:srcset|imagesrcset))=(["'])([^"']*)\2/gi, (match, attr, quote, value) => {
    return ` ${attr}=${quote}${prefixSrcset(prefix, value)}${quote}`;
  });
  text = text.replace(/\s((?:data-src|(?:xlink:)?(?:href|src|poster|action)))=(["'])([^"']*)\2/gi, (match, attr, quote, value) => {
    return ` ${attr}=${quote}${prefixUrl(prefix, value)}${quote}`;
  });
  text = text.replace(/(\scontent=)(["'])(\/[^"']*)\2/gi, (match, attr, quote, value) => {
    return `${attr}${quote}${prefixUrl(prefix, value)}${quote}`;
  });
  text = rewriteCssUrls(text, prefix);
  if (!text.includes("/*hub-prefix*/")) {
    const tag = `<script>/*hub-prefix*/${bootSource(prefix)}</script>`;
    if (/<head[^>]*>/i.test(text)) text = text.replace(/<head[^>]*>/i, (head) => head + tag);
    else text = tag + text;
  }
  return text;
}

function rewriteSanity(text, prefix) {
  const local = prefix + "/sanity-cdn";
  return text
    .replaceAll("https://cdn.sanity.io", local)
    .replaceAll("https:\\/\\/cdn.sanity.io", local)
    .replaceAll("//cdn.sanity.io", local);
}

function rewriteEditions(text, prefix) {
  const unpkg = prefix + "/_vendor/unpkg.com";
  const unpkgEscaped = unpkg.replaceAll("/", "\\/");
  const prefixEscaped = prefix.replaceAll("/", "\\/");
  text = text
    .replaceAll("https://cdn.shopify.com", prefix)
    .replaceAll("https:\\/\\/cdn.shopify.com", prefixEscaped)
    .replaceAll("//cdn.shopify.com", prefix)
    .replaceAll("https://unpkg.com", unpkg)
    .replaceAll("https:\\/\\/unpkg.com", unpkgEscaped);
  return text.replaceAll("/^(https?|blob):/", "/^(https?|blob:|\\/editions\\/)/");
}

export function rewriteBody(text, ext, mount) {
  const prefix = "/" + mount;
  if (mount === "metamask" && ext === ".js") {
    text = text.replaceAll("https://www.gstatic.com/draco/versioned/decoders/1.5.5/", prefix + "/glb/draco/");
  }
  if (mount === "editions" && (ext === ".html" || ext === ".css" || ext === ".js" || ext === ".mjs" || ext === ".json" || ext === ".svg")) {
    text = rewriteEditions(text, prefix);
  }
  if (mount === "apechain" && (ext === ".html" || ext === ".css" || ext === ".js" || ext === ".mjs" || ext === ".rsc")) {
    text = rewriteSanity(text, prefix);
  }
  if (mount === "cartier" && (ext === ".html" || ext === ".css" || ext === ".js" || ext === ".mjs" || ext === ".svg")) {
    if (ext === ".html") {
      // The production injector starts silent login and checkout fraud scoring.
      text = text.replace('<script src="https://www.cartier.com/static/core-scripts.js"></script>', "");
    }
    text = text.replaceAll("https://www.cartier.com", "");
    text = text.replaceAll("https:\\/\\/www.cartier.com", "");
    text = text.replaceAll("//www.cartier.com", "");
    text = text.replaceAll("https://websitefactory.cartier.com", prefix + "/_vendor/websitefactory.cartier.com");
    text = text.replaceAll("https://fea-core-features.richemont.com", prefix + "/_vendor/fea-core-features.richemont.com");
  }
  if (ext === ".html") {
    if (mount === "unseen") {
      text = text.replaceAll("https:\\/\\/unseen.co", "");
      text = text.replaceAll("https://unseen.co", "");
    }
    text = rewriteHtml(text, prefix);
    if (mount === "noomo" || mount === "immersive-g" || mount === "primland" || mount === "hubtown") {
      text = text.replaceAll('baseURL:"/"', `baseURL:"${prefix}/"`);
    }
    return text;
  }
  if (ext === ".css" || ext === ".svg") return rewriteCssUrls(text, prefix);
  if (mount === "igloo" && (ext === ".js" || ext === ".mjs")) {
    text = text.replace('r=>U(this,tr).format(r===""?"/":r)','r=>U(this,tr).format(r===""?"/":r)||r||"/"');
    text = text.replaceAll("window.location.origin", 'window.location.origin+"/igloo"');
    text = text.replaceAll('new Worker("/assets/', 'new Worker("/igloo/assets/');
    text = text.replaceAll("url(/assets/", "url(/igloo/assets/");
    text = text.replaceAll('new a3({base:""', 'new a3({base:"/igloo"');
  }
  if (mount === "lusion" && (ext === ".js" || ext === ".mjs")) {
    text = text.replace(
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,""),e}',
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,"").replace(/^lusion\\/?/,""),e}',
    );
    text = text.replace(
      "window.location.href=window.location.origin),this.target",
      'window.location.href=window.location.origin+"/lusion/"),this.target',
    );
  }
  if (mount === "everswap" && (ext === ".js" || ext === ".mjs")) {
    text = text.replace(
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,""),e}',
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,"").replace(/^everswap\\/?/,""),e}',
    );
  }
  if (mount === "oryzo" && (ext === ".js" || ext === ".mjs")) {
    text = text.replace(
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,""),e}',
      'parsePath(e){return e=e.replace(/^\\/|\\/$/g,"").replace(/^oryzo\\/?/,""),e}',
    );
    text = text.replace('p.wasmURL="https://unpkg.com/"', 'p.wasmURL="/_vendor/unpkg.com/"');
  }
  if (mount === "apechain" && (ext === ".js" || ext === ".mjs")) {
    text = text.replace('pathHasPrefix)(e,"")', 'pathHasPrefix)(e,"/apechain")');
    text = text.replace('addPathPrefix)(e,"")', 'addPathPrefix)(e,"/apechain")');
    text = text.replace(
      'function n(e){return e}Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"removeBasePath"',
      'function n(e){if(!(0,r(45119).hasBasePath)(e))return e;e=e.slice(9);return e||"/"}Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"removeBasePath"',
    );
  }
  return text;
}


