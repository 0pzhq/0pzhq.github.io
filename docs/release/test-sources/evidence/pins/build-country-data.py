from pathlib import Path
import json,re,hashlib
base=Path('/usr/share/zoneinfo')
source=base/'zone.tab'
names={l.split('\t')[0]:l.split('\t')[1] for l in (base/'iso3166.tab').read_text().splitlines() if l and not l.startswith('#')}
def coord(value):
    lat,lon=re.fullmatch(r'([+-]\d+)([+-]\d+)',value).groups()
    def part(s,n):
        sign=-1 if s[0]=='-' else 1
        digits=s[1:]
        return round(sign*(int(digits[:n])+int(digits[n:n+2])/60+(int(digits[n+2:])/3600 if len(digits)>n+2 else 0)),6)
    return part(lat,2),part(lon,3)
rows={}
for line in source.read_text().splitlines():
    if not line or line.startswith('#'):continue
    code,value,zone,*comment=line.split('\t')
    if code not in rows:
        lat,lon=coord(value)
        rows[code]=[names[code],lat,lon,zone]
rows['BV']=[names['BV'],-(54+25.3/60),3+21.5/60,'Bouvetøya','https://data.aad.gov.au/aadc/gaz/place_names_within_map.cfm?east=20&north=-45&south=-65&west=-35']
rows['HM']=[names['HM'],-53,73.5,'Heard Island','https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/heard-island/features-values/']
assert set(rows)==set(names)
p=Path('/workspace/scratch/56307e109374/work/client078/app/assets/country-anchors-078.js')
header='''// Country fallback geography. These are representative places, never inferred user coordinates.
// IANA tzdb 2026c zone.tab and iso3166.tab (public domain): https://ftp.iana.org/tz/tzdb-2026c/
// First listed time-zone representative per code; not a country's centroid, capital, or boundary.
// BV and HM have no zone.tab rows. Their Australian Antarctic Division gazetteer/location
// sources are attached to the two entries. Country naming follows IANA iso3166.tab.
export const COUNTRY_ANCHOR_VERSION = 'IANA-tzdb-2026c+AAD-2026-11-30';
export const COUNTRY_ANCHOR_SOURCE = 'https://ftp.iana.org/tz/tzdb-2026c/zone.tab';
const rows = '''
p.write_text(header+json.dumps(dict(sorted(rows.items())),ensure_ascii=False,separators=(',',':'))+''';
const normalizeName = value => typeof value === 'string' ? value.normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'') : '';
const names = new Map();
for (const [code, row] of Object.entries(rows)) names.set(normalizeName(row[0]),code);
// Exact English region names, not browser locale, supply familiar names such as South Korea.
try { const display = new Intl.DisplayNames(['en'],{type:'region'}); for(const code of Object.keys(rows)) names.set(normalizeName(display.of(code)),code); } catch {}
for (const [name, code] of Object.entries({'United States of America':'US','Russian Federation':'RU','Korea, Republic of':'KR','Republic of Korea':'KR','Korea, Democratic People’s Republic of':'KP','Iran, Islamic Republic of':'IR','Viet Nam':'VN','Türkiye':'TR','Turkey':'TR','Syrian Arab Republic':'SY','Taiwan, Province of China':'TW','Lao People’s Democratic Republic':'LA','Moldova, Republic of':'MD','Tanzania, United Republic of':'TZ','Bolivia, Plurinational State of':'BO','Venezuela, Bolivarian Republic of':'VE','Palestine, State of':'PS','Congo, Democratic Republic of the':'CD','Czech Republic':'CZ','Swaziland':'SZ','Cape Verde':'CV','East Timor':'TL'})) names.set(normalizeName(name),code);
export const countryCodes = Object.freeze(Object.keys(rows));
export function resolveCountryCode(location) {
  let code = typeof location?.countryCode === 'string' ? location.countryCode.trim().toUpperCase() : '';
  if (code === 'UK') code = 'GB';
  if (Object.hasOwn(rows,code)) return code;
  return names.get(normalizeName(location?.country)) || null;
}
export function countryAnchor(location) {
  const countryCode = typeof location === 'string' ? resolveCountryCode({countryCode:location}) : resolveCountryCode(location);
  if (!countryCode) return null;
  const [country,lat,lon,place,sourceUrl] = rows[countryCode];
  return Object.freeze({countryCode,country,lat,lon,place,version:COUNTRY_ANCHOR_VERSION,sourceUrl:sourceUrl || COUNTRY_ANCHOR_SOURCE});
}
/* OZ resource 078 */
''')
report={'countries':len(rows),'version':'2026c','inputs':{f:hashlib.sha256((base/f).read_bytes()).hexdigest() for f in ['zone.tab','iso3166.tab']},'source':'https://ftp.iana.org/tz/tzdb-2026c/','exceptionSources':{c:rows[c][-1] for c in ['BV','HM']}}
Path('/workspace/scratch/56307e109374/evidence/pins/country-data-provenance.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report))
