export interface LoginData {
  uuid: string;
  theme: Theme;
  hasAcceptedTermsAndConditions: boolean;
  hasAgreedToDataCollectionAndStorage: boolean;
}

export type Theme =
  | 'ruby'
  | 'garnet'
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
  | 'bronzite'
  | 'simbirsite';
export enum ThemeOptions {
  Ruby = 'ruby',
  Garnet = 'garnet',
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
  Bronzite = 'bronzite',
  Simbirsite = 'simbirsite',
}

export interface UserData {
  email: string;
  given_name: string;
  picture: string;
  uuid: string;
  theme: Theme;
}
