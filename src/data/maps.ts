import type { MapInfo } from '../types';

// Set `pool` to match the current Active Duty / FACEIT pool.
// Maps with pool: false still work, they are just listed after the pool maps.
export const MAPS: MapInfo[] = [
  {
    id: 'mirage',
    file: 'de_mirage',
    name: 'Mirage',
    pool: true,
    callouts: [
      'T Spawn', 'T Ramp', 'Palace', 'Tetris', 'Sandwich', 'Firebox', 'Stairs', 'Jungle', 'CT',
      'Ticket Booth', 'Top Mid', 'Mid', 'Window', 'Connector', 'Short', 'Catwalk', 'Underpass',
      'B Apartments', 'Van', 'Bench', 'Market', 'Market Window', 'Kitchen', 'B Site', 'A Site',
    ],
  },
  {
    id: 'dust2',
    file: 'de_dust2',
    name: 'Dust II',
    pool: true,
    callouts: [
      'T Spawn', 'Outside Long', 'Long Doors', 'Blue', 'Pit', 'Long', 'A Car', 'A Site', 'Goose',
      'CT Spawn', 'A Short', 'Catwalk', 'Mid', 'Xbox', 'Mid Doors', 'Lower Tunnels', 'Upper Tunnels',
      'B Tunnels', 'B Doors', 'B Window', 'B Platform', 'Back Plat', 'B Car', 'B Site', 'Top Mid',
    ],
  },
  {
    id: 'inferno',
    file: 'de_inferno',
    name: 'Inferno',
    pool: true,
    callouts: [
      'T Spawn', 'Second Mid', 'Mid', 'Apartments', 'Balcony', 'Boiler', 'Pit', 'Graveyard', 'Truck',
      'Library', 'Arch', 'Moto', 'Short', 'A Site', 'Banana', 'First Orange', 'Second Orange',
      'Sandbags', 'Car', 'Logs', 'Coffins', 'Construction', 'Dark', 'New Box', 'Fountain',
      'B Site', 'CT Spawn',
    ],
  },
  {
    id: 'nuke',
    file: 'de_nuke',
    name: 'Nuke',
    pool: true,
    callouts: [
      'T Spawn', 'T Roof', 'Outside', 'Silo', 'Garage', 'Mini', 'Secret', 'Lobby', 'Squeaky', 'Hut',
      'Heaven', 'Hell', 'Main', 'A Site', 'Ramp', 'Lower', 'B Site', 'Vents', 'CT Spawn', 'Rafters',
    ],
  },
  {
    id: 'ancient',
    file: 'de_ancient',
    name: 'Ancient',
    pool: true,
    callouts: [
      'T Spawn', 'A Main', 'Donut', 'Temple', 'Elbow', 'A Site', 'Mid', 'Red Room', 'Cave', 'B Ramp',
      'B Lane', 'Pillar', 'B Site', 'CT Spawn', 'House', 'Water',
    ],
  },
  {
    id: 'anubis',
    file: 'de_anubis',
    name: 'Anubis',
    pool: true,
    callouts: [
      'T Spawn', 'A Main', 'A Connector', 'Heaven', 'A Site', 'Mid', 'Bridge', 'Canal', 'Water',
      'B Main', 'B Connector', 'Palace', 'Street', 'B Site', 'CT Spawn',
    ],
  },
  {
    id: 'train',
    file: 'de_train',
    name: 'Train',
    pool: true,
    callouts: [
      'T Spawn', 'T Main', 'T Connector', 'Ivy', 'Popdog', 'Connector', 'A Site', 'Sandwich',
      'Heaven', 'Hell', 'Z Connector', 'Upper B', 'Lower B', 'B Halls', 'B Site', 'CT Spawn',
    ],
  },
  {
    id: 'overpass',
    file: 'de_overpass',
    name: 'Overpass',
    pool: true,
    callouts: [
      'T Spawn', 'Monster', 'Water', 'Short', 'Connector', 'Heaven', 'Bank', 'Pillar', 'B Site',
      'Long A', 'Toilets', 'Party', 'Truck', 'Fountain', 'A Site', 'CT Spawn',
    ],
  },
  {
    id: 'vertigo',
    file: 'de_vertigo',
    name: 'Vertigo',
    pool: false,
    callouts: [
      'T Spawn', 'A Ramp', 'Elevator', 'A Site', 'Mid', 'Generator', 'Construction', 'B Stairs',
      'B Site', 'CT Spawn',
    ],
  },
];

export const mapById = (id: string) => MAPS.find((m) => m.id === id);
