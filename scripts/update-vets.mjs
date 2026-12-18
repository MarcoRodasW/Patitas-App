// Regenera src/data/vets.json con los lugares abiertos de Overture Maps (solo Honduras).
// npm install --no-save @duckdb/node-api
// node scripts/update-vets.mjs 2026-12-16.0   <- versión vigente en https://docs.overturemaps.org/release-calendar/
import { writeFileSync } from 'node:fs';
import { DuckDBInstance } from '@duckdb/node-api';

const release = process.argv[2];
if (!/^\d{4}-\d\d-\d\d\.\d+$/.test(release ?? '')) throw new Error('Indica la versión, por ejemplo 2026-12-16.0');

const db = await (await DuckDBInstance.create()).connect();
await db.run("install httpfs; load httpfs; set s3_region='us-west-2'");
const result = await db.runAndReadAll(`
  select to_json(t)::varchar from (
    select id, trim(names.primary) as name, round(bbox.ymin, 6)::double as lat, round(bbox.xmin, 6)::double as lon,
      trim(addresses[1].freeform) as street, trim(addresses[1].locality) as city, phones[1]::varchar as phone
    from read_parquet('s3://overturemaps-us-west-2/release/${release}/theme=places/type=place/*')
    where bbox.xmin between -89.4 and -83.1 and bbox.ymin between 12.9 and 16.6
      and addresses[1].country = 'HN' and confidence >= 0.5
      and coalesce(operating_status::varchar, 'open') = 'open'
      -- Los registros de Foursquare exigen avisos de licencia adicionales.
      and not list_contains(list_transform(sources, lambda x: x.dataset), 'Foursquare')
      and (list_contains(taxonomy.hierarchy, 'veterinary_care')
        or regexp_matches(names.primary, '(cl[ií]nica|hospital|consultorio).*veterinari', 'i'))
      -- Tiendas agropecuarias sin relación con mascotas.
      and (names.primary ilike '%vet%'
        or not regexp_matches(names.primary, 'agro|agr[ií]co|av[ií]cola|ganader|inversiones|gen[eé]tica', 'i'))
    order by confidence desc, id
  ) t`);

const vets = [];
for (const [json] of result.getRows()) {
  const { street, city, phone, ...vet } = JSON.parse(json);
  // Mismo nombre a menos de ~5 km: ficha duplicada. Queda la de mayor confianza.
  if (vets.some(other => other.name.toLowerCase() === vet.name.toLowerCase()
    && Math.hypot(other.lat - vet.lat, other.lon - vet.lon) < 0.045)) continue;
  const address = [street, street?.toLowerCase().includes(city?.toLowerCase()) ? null : city].filter(Boolean).join(', ');
  vets.push({ ...vet, address, phone: phone ?? null });
}
if (!vets.length) throw new Error('Sin resultados; no se modificó el archivo.');
vets.sort((a, b) => a.id < b.id ? -1 : 1);
writeFileSync(new URL('../src/data/vets.json', import.meta.url), `[\n${vets.map(vet => JSON.stringify(vet)).join(',\n')}\n]\n`);
console.log(`${vets.length} veterinarias, ${vets.filter(vet => vet.phone).length} con teléfono`);
