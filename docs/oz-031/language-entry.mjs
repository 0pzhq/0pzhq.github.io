// Public website entry only. Automatic choices never become a manual preference.
export const EXPLICIT_KEY = "oz.website.language.explicit.v1";
export const AUTO_KEY = "oz.website.language.auto.v1";
export const LEGACY_KEY = "oz.navigator.locale";
export const CLOCK_KEY = "oz.memory.clock." + LEGACY_KEY;
export const COUNTRY_ENDPOINT = "/_oz/locale-context.json";
export const PATHS = Object.freeze({en:"/", he:"/he/", ru:"/ru/", ja:"/ja/", "zh-hans":"/zh/", ko:"/ko/", es:"/es/", "pt-br":"/pt/", hi:"/hi/", de:"/de/", fr:"/fr/", it:"/it/", pl:"/pl/", uk:"/uk/", nl:"/nl/", el:"/el/", cs:"/cs/", sv:"/sv/"});

export function supportedLanguage(value) {
  if (typeof value !== "string") return null;
  const tag = value.trim().toLowerCase().replaceAll("_", "-");
  if (Object.hasOwn(PATHS, tag)) return tag;
  const primary = tag.split("-")[0];
  if (primary === "zh") {
    // The shipped Chinese edition is Simplified; Traditional is not advertised as supported.
    try { return new Intl.Locale(tag).maximize().script === "Hans" ? "zh-hans" : null; }
    catch { return null; }
  }
  if (primary === "pt") return "pt-br";
  if (primary === "iw") return "he";
  return Object.hasOwn(PATHS, primary) ? primary : null;
}

const timezoneGroups = {
  de: "Europe/Berlin Europe/Busingen Europe/Vienna Europe/Zurich Europe/Vaduz",
  fr: "Europe/Paris Europe/Monaco",
  it: "Europe/Rome Europe/San_Marino Europe/Vatican",
  pl: "Europe/Warsaw Poland",
  uk: "Europe/Kyiv Europe/Kiev Europe/Uzhgorod Europe/Zaporozhye",
  nl: "Europe/Amsterdam",
  el: "Europe/Athens",
  cs: "Europe/Prague",
  sv: "Europe/Stockholm",

  he: "Asia/Jerusalem Asia/Tel_Aviv Israel",
  ru: "Europe/Moscow Europe/Kaliningrad Europe/Kirov Europe/Samara Europe/Astrakhan Europe/Saratov Europe/Ulyanovsk Europe/Volgograd Asia/Anadyr Asia/Barnaul Asia/Chita Asia/Irkutsk Asia/Kamchatka Asia/Khandyga Asia/Krasnoyarsk Asia/Magadan Asia/Novokuznetsk Asia/Novosibirsk Asia/Omsk Asia/Sakhalin Asia/Srednekolymsk Asia/Tomsk Asia/Ust-Nera Asia/Vladivostok Asia/Yakutsk Asia/Yekaterinburg W-SU",
  ja: "Asia/Tokyo Japan",
  "zh-hans": "Asia/Shanghai Asia/Chongqing Asia/Chungking Asia/Harbin Asia/Urumqi PRC",
  ko: "Asia/Seoul Asia/Pyongyang ROK",
  hi: "Asia/Kolkata Asia/Calcutta",
  es: "Europe/Madrid Africa/Ceuta Atlantic/Canary America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Mazatlan America/Bahia_Banderas America/Chihuahua America/Ciudad_Juarez America/Hermosillo America/Ojinaga America/Tijuana Mexico/BajaNorte Mexico/BajaSur Mexico/General America/Guatemala America/Tegucigalpa America/Managua America/El_Salvador America/Costa_Rica America/Panama America/Havana Cuba America/Santo_Domingo America/Puerto_Rico America/Bogota America/Caracas America/Guayaquil Pacific/Galapagos America/Lima America/La_Paz America/Santiago America/Coyhaique America/Punta_Arenas Pacific/Easter Chile/Continental Chile/EasterIsland America/Argentina/Buenos_Aires America/Argentina/Catamarca America/Argentina/Cordoba America/Argentina/Jujuy America/Argentina/La_Rioja America/Argentina/Mendoza America/Argentina/Rio_Gallegos America/Argentina/Salta America/Argentina/San_Juan America/Argentina/San_Luis America/Argentina/Tucuman America/Argentina/Ushuaia America/Buenos_Aires America/Catamarca America/Cordoba America/Jujuy America/Mendoza America/Rosario America/Montevideo America/Asuncion",
  "pt-br": "Europe/Lisbon Atlantic/Madeira Atlantic/Azores Portugal America/Araguaina America/Bahia America/Belem America/Boa_Vista America/Campo_Grande America/Cuiaba America/Eirunepe America/Fortaleza America/Maceio America/Manaus America/Noronha America/Porto_Velho America/Recife America/Rio_Branco America/Santarem America/Sao_Paulo Brazil/Acre Brazil/DeNoronha Brazil/East Brazil/West",
};
const timezoneLanguages = new Map(Object.entries(timezoneGroups).flatMap(([language,zones]) => zones.split(" ").map(zone => [zone,language])));
const countryGroups = {
  de:"DE AT CH LI", fr:"FR MC", it:"IT SM VA", pl:"PL", uk:"UA", nl:"NL", el:"GR CY", cs:"CZ", sv:"SE",

  he:"IL", ru:"RU", ja:"JP", "zh-hans":"CN", ko:"KR KP", hi:"IN",
  es:"ES MX GT HN SV NI CR PA CU DO PR CO VE EC PE BO CL AR UY PY",
  "pt-br":"BR PT",
};
const countryLanguages = new Map(Object.entries(countryGroups).flatMap(([language,countries]) => countries.split(" ").map(country => [country,language])));
const ambiguousTimezone = /^(?:Etc\/|UTC$|UCT$|GMT|Greenwich$|Universal$|Zulu$|[+-]\d{2}(?::?\d{2})?$)/i;

export function timezoneLanguage(zone) {
  if (typeof zone !== "string" || !zone || ambiguousTimezone.test(zone)) return null;
  if (timezoneLanguages.has(zone)) return timezoneLanguages.get(zone);
  try {
    const canonical = new Intl.DateTimeFormat("en", {timeZone:zone}).resolvedOptions().timeZone;
    if (ambiguousTimezone.test(canonical)) return null;
    // Known English or unsupported-language regions are resolved to English.
    // A contradictory country hint must not override a known city timezone.
    return timezoneLanguages.get(canonical) || "en";
  } catch { return null; }
}

export function countryLanguage(country) {
  return typeof country === "string" ? countryLanguages.get(country.toUpperCase()) || "en" : "en";
}

export async function fetchCountry({fetcher=globalThis.fetch, timeoutMs=800}={}) {
  const controller = new AbortController();
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(async () => {
        const response = await fetcher(COUNTRY_ENDPOINT, {
          cache:"no-store", credentials:"same-origin", mode:"same-origin", redirect:"error",
          headers:{Accept:"application/json"}, signal:controller.signal,
        });
        if (!response.ok) return null;
        const data = await response.json();
        return /^[A-Z]{2}$/.test(data?.country || "") ? data.country : null;
      }),
      new Promise(resolve => { timer=setTimeout(() => {controller.abort();resolve(null);}, timeoutMs); }),
    ]);
  } catch { return null; }
  finally { clearTimeout(timer); controller.abort(); }
}

export function choiceURL(value, language) {
  const url = new URL(value);
  const chosen = supportedLanguage(language);
  if (chosen && (url.searchParams.has("lang") || chosen === "en" && url.pathname === "/")) {
    url.searchParams.set("lang", chosen);
  }
  return url;
}

export function createLanguageEntry({
  getStorage=()=>globalThis.localStorage,
  getLanguages=()=>globalThis.navigator?.languages?.length ? [...navigator.languages] : [globalThis.navigator?.language || "en"],
  getTimezone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone,
  getCountry=()=>fetchCountry(), now=()=>Date.now(),
  notify=language=>globalThis.dispatchEvent?.(new CustomEvent("oz:language", {detail:language})),
}={}) {
  let memoryExplicit = null;
  const read = key => {try {return getStorage()?.getItem(key) ?? null;} catch {return null;}};
  const write = (key,value) => {try {getStorage()?.setItem(key,value);} catch {}};
  const json = key => {try {return JSON.parse(read(key));} catch {return null;}};
  const saveExplicit = (language,source,at) => {
    memoryExplicit={version:1,language,source,at};
    write(EXPLICIT_KEY,JSON.stringify(memoryExplicit));
    return memoryExplicit;
  };
  function preferred() {
    const saved=json(EXPLICIT_KEY);
    let explicit=memoryExplicit;
    if (saved?.version===1 && supportedLanguage(saved.language) && Number.isFinite(saved.at) && (!explicit || saved.at>explicit.at)) explicit=saved;
    const legacy=supportedLanguage(read(LEGACY_KEY));
    const clock=json(CLOCK_KEY);
    if (legacy && (!explicit || legacy!==explicit.language && Number.isFinite(clock?.at) && clock.at>explicit.at)) {
      explicit=saveExplicit(legacy,"legacy-selector",Number.isFinite(clock?.at) ? clock.at : now());
    }
    if (explicit) memoryExplicit=explicit;
    return explicit ? supportedLanguage(explicit.language) : null;
  }
  function remember(value) {
    const language=supportedLanguage(value);
    if (!language) return false;
    const clock=json(CLOCK_KEY);
    const at=Math.max(now(),Number.isFinite(clock?.at) ? clock.at+1 : 0,memoryExplicit?.at ? memoryExplicit.at+1 : 0);
    saveExplicit(language,"selector",at);
    // The new website-only editions must not write unsupported language codes
    // into the existing app preference shared by the original nine editions.
    if (["de","fr","it","pl","uk","nl","el","cs","sv"].includes(language)) return true;
    // Preserve the existing client/website shared preference clock and event contract.
    write(CLOCK_KEY,JSON.stringify({at,pending:language}));
    write(LEGACY_KEY,language);
    write(CLOCK_KEY,JSON.stringify({at}));
    try {notify(language);} catch {}
    return true;
  }
  async function resolve(value) {
    const url=new URL(value);
    // Prefixes (including deep links) are explicit; every other deep route is untouched.
    const prefix=Object.entries(PATHS).find(([language,path]) => language!=="en" && url.pathname.startsWith(path));
    if (url.pathname!=="/") return {url,language:prefix?.[0] || "en",source:prefix ? "url-prefix" : "deep-route"};
    const query=supportedLanguage(url.searchParams.get("lang"));
    if (query) {url.pathname=PATHS[query];return {url,language:query,source:"url-query"};}
    let language=preferred(),source="explicit";
    if (!language) {
      let languages;
      try {languages=getLanguages();} catch {languages=["en"];}
      if (!Array.isArray(languages) || !languages.length) languages=["en"];
      language=languages.map(supportedLanguage).find(value => value && value!=="en");
      source="browser";
      if (!language) {
        let zone;
        try {zone=getTimezone();} catch {}
        language=timezoneLanguage(zone);
        source="timezone";
        if (!language) {
          let country;
          try {country=await getCountry();} catch {}
          // A selector action or cross-tab explicit choice during the lookup always wins.
          language=preferred();
          if (language) source="explicit";
          else {language=countryLanguage(country);source=countryLanguages.has(country) ? "country" : "fallback";}
        }
      }
      if (!language) {language="en";source="fallback";}
      if (source!=="explicit") write(AUTO_KEY,JSON.stringify({version:1,language,source,at:now()}));
    }
    url.pathname=PATHS[language];
    return {url,language,source};
  }
  return {resolve,remember,preferred};
}

const browserEntry = createLanguageEntry();
export const resolveHomepageLanguage = value => browserEntry.resolve(value);
export const rememberExplicitLanguage = value => browserEntry.remember(value);
export const preferredLanguage = () => browserEntry.preferred();
/* OZ resource 096 */
