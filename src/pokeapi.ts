export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const locationsURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    try {
        const res = await fetch(locationsURL);
        const areas: ShallowLocations = await res.json();
        return areas;
    } catch (e) {
        throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    try {
        const res = await fetch(locationURL);
        if (!res.ok) {
            throw new Error(`${res.status} ${res.statusText}`);
        }
        const area = await res.json();
        return {
            name: area["name"],
        };
    } catch (e) {
        throw new Error(`Error fetching location '${locationName}': ${(e as Error).message}`);
    }
  }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: { name: string, url: string }[];
};

export type Location = {
    name: string;
};