// services/countryService.ts
export type Country = {
  name: { common: string };
  cca2: string;
  flags: { png: string };
};

export async function getCountries(): Promise<Country[]> {
  const res = await fetch(
    'https://restcountries.com/v3.1/all?fields=name,cca2,flags',
  );
  const data = await res.json();

  return data
    .filter((c: any) => c.cca2 && c.name?.common && c.flags?.png)
    .sort((a: any, b: any) => a.name.common.localeCompare(b.name.common));
}
