export type Theme =
  | 'garnet'
  | 'ruby'
  | 'carnelian'
  | 'sunstone'
  | 'amber'
  | 'pyrite'
  | 'emerald'
  | 'jade'
  | 'celestite'
  | 'sapphire'
  | 'charoite'
  | 'amethyst'
  | 'kunzite'
  | 'rhodochrosite'
  | 'diamond'
  | 'azeztulite'
  | 'simbirsite'
  | 'bronzite';
export enum ThemeOptions {
  Garnet = 'garnet',
  Ruby = 'ruby',
  Carnelian = 'carnelian',
  Sunstone = 'sunstone',
  Amber = 'amber',
  Pyrite = 'pyrite',
  Emerald = 'emerald',
  Jade = 'jade',
  Celestite = 'celestite',
  Sapphire = 'sapphire',
  Charoite = 'charoite',
  Amethyst = 'amethyst',
  Kunzite = 'kunzite',
  Rhodochrosite = 'rhodochrosite',
  Diamond = 'diamond',
  Azeztulite = 'azeztulite',
  Simbirsite = 'simbirsite',
  Bronzite = 'bronzite',
}

export interface UserData {
  email: string;
  given_name: string;
  picture: string;
  uuid: string;
  theme: Theme;
}
