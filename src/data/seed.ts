import type { Lineup, Movement, Side, Site, UtilType } from '../types';
import { VIDEOS } from './videos';

// Starter catalog of common utility per map: what it is, where from, where to.
// Exact aim spots change with map updates, so these ship without crosshair
// screenshots. Each card links a video search; edit a card to add your own
// screenshots, setpos and radar points once you have checked it in game.

type Extra = Partial<Pick<Lineup, 'purpose' | 'movement' | 'notes'>>;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function s(
  map: string,
  side: Side,
  site: Site,
  type: UtilType,
  name: string,
  from: string,
  to: string,
  extra: Extra = {},
): Lineup {
  const id = `${map}-${slug(name)}-${slug(from)}`;
  return {
    id,
    video: VIDEOS[id],
    map,
    name,
    type,
    side,
    site,
    from,
    to,
    purpose: extra.purpose,
    movement: (extra.movement ?? 'unknown') as Movement,
    click: 'unknown',
    notes: extra.notes,
    images: {},
    builtin: true,
    updatedAt: 0,
  };
}

export const SEED: Lineup[] = [
  // Mirage
  s('mirage', 'T', 'Mid', 'smoke', 'Window smoke', 'T Spawn', 'Window', { movement: 'jumpthrow', purpose: 'Cuts the mid AWP off from Window so T can take mid and connector.' }),
  s('mirage', 'T', 'Mid', 'smoke', 'Top connector smoke', 'Top Mid', 'Connector', { purpose: 'Blocks connector so T can push short or cross mid.' }),
  s('mirage', 'T', 'A', 'smoke', 'CT smoke', 'T Ramp', 'CT', { purpose: 'Blocks the CT rotate and the CT angle onto A site.' }),
  s('mirage', 'T', 'A', 'smoke', 'Jungle smoke', 'T Ramp', 'Jungle', { purpose: 'Blocks jungle and connector players looking at A.' }),
  s('mirage', 'T', 'A', 'smoke', 'Stairs smoke', 'T Ramp', 'Stairs', { purpose: 'Blocks stairs, part of the default A execute.' }),
  s('mirage', 'T', 'A', 'molotov', 'Firebox molotov', 'T Ramp', 'Firebox'),
  s('mirage', 'T', 'A', 'flash', 'Palace popflash', 'Palace', 'A Site'),
  s('mirage', 'T', 'B', 'smoke', 'Market window smoke', 'B Apartments', 'Market Window'),
  s('mirage', 'T', 'B', 'smoke', 'Kitchen smoke', 'B Apartments', 'Kitchen'),
  s('mirage', 'T', 'B', 'smoke', 'Short smoke', 'Mid', 'Short'),
  s('mirage', 'T', 'B', 'flash', 'B apartments popflash', 'B Apartments', 'B Site'),
  s('mirage', 'CT', 'A', 'molotov', 'Palace molotov', 'A Site', 'Palace', { purpose: 'Stops or delays a palace push.' }),
  s('mirage', 'CT', 'B', 'molotov', 'B apartments molotov', 'B Site', 'B Apartments', { purpose: 'Holds the apartments exit on a B rush.' }),
  s('mirage', 'CT', 'Mid', 'smoke', 'Top mid smoke', 'Connector', 'Top Mid'),

  // Dust II
  s('dust2', 'T', 'Mid', 'smoke', 'Xbox smoke', 'T Spawn', 'Xbox', { movement: 'jumpthrow', purpose: 'Lets T cross mid to short / lower tunnels.' }),
  s('dust2', 'T', 'A', 'smoke', 'A CT smoke', 'Outside Long', 'CT Spawn', { purpose: 'Blocks the CT rotate for a long A take.' }),
  s('dust2', 'T', 'A', 'smoke', 'Long cross smoke', 'Outside Long', 'Long', { purpose: 'Covers the cross from long doors to blue / pit.' }),
  s('dust2', 'T', 'A', 'flash', 'Long doors popflash', 'Outside Long', 'Long Doors'),
  s('dust2', 'T', 'A', 'molotov', 'Goose molotov', 'Long', 'Goose'),
  s('dust2', 'T', 'B', 'smoke', 'B doors smoke', 'Upper Tunnels', 'B Doors', { purpose: 'Blocks CTs rotating through B doors.' }),
  s('dust2', 'T', 'B', 'smoke', 'B window smoke', 'Upper Tunnels', 'B Window'),
  s('dust2', 'T', 'B', 'molotov', 'Back plat molotov', 'Upper Tunnels', 'Back Plat'),
  s('dust2', 'CT', 'Mid', 'smoke', 'Mid doors smoke', 'CT Spawn', 'Mid Doors', { purpose: 'Lets CTs cross mid doors safely.' }),
  s('dust2', 'CT', 'B', 'molotov', 'Upper tunnels molotov', 'B Site', 'Upper Tunnels', { purpose: 'Delays a B rush out of tunnels.' }),
  s('dust2', 'CT', 'A', 'flash', 'Long flash for peek', 'A Site', 'Long'),

  // Inferno
  s('inferno', 'T', 'B', 'smoke', 'CT smoke', 'Banana', 'CT Spawn', { purpose: 'Blocks the CT rotation onto B.' }),
  s('inferno', 'T', 'B', 'smoke', 'Coffins smoke', 'Banana', 'Coffins'),
  s('inferno', 'T', 'B', 'molotov', 'Sandbags molotov', 'Banana', 'Sandbags'),
  s('inferno', 'T', 'B', 'molotov', 'Car molotov', 'Banana', 'Car'),
  s('inferno', 'T', 'B', 'flash', 'B site popflash', 'Banana', 'B Site'),
  s('inferno', 'T', 'A', 'smoke', 'Pit smoke', 'Second Mid', 'Pit'),
  s('inferno', 'T', 'A', 'smoke', 'Library smoke', 'Apartments', 'Library'),
  s('inferno', 'T', 'A', 'smoke', 'Arch smoke', 'Second Mid', 'Arch'),
  s('inferno', 'T', 'A', 'flash', 'Apartments popflash', 'Apartments', 'A Site'),
  s('inferno', 'CT', 'B', 'molotov', 'Banana molotov', 'B Site', 'Banana', { purpose: 'Stops the early banana push.' }),
  s('inferno', 'CT', 'B', 'smoke', 'Banana smoke', 'B Site', 'Banana'),
  s('inferno', 'CT', 'Mid', 'molotov', 'Second mid molotov', 'Arch', 'Second Mid'),

  // Nuke
  s('nuke', 'T', 'Other', 'smoke', 'Outside mini smoke', 'T Roof', 'Mini', { purpose: 'Part of the outside cross smokes.' }),
  s('nuke', 'T', 'Other', 'smoke', 'Outside garage smoke', 'Outside', 'Garage'),
  s('nuke', 'T', 'A', 'smoke', 'Heaven smoke', 'Lobby', 'Heaven'),
  s('nuke', 'T', 'B', 'smoke', 'Ramp smoke', 'Lobby', 'Ramp', { purpose: 'Blocks ramp room so T can cross lobby.' }),
  s('nuke', 'T', 'A', 'flash', 'Hut popflash', 'Lobby', 'Hut'),
  s('nuke', 'T', 'A', 'molotov', 'Hut molotov', 'Lobby', 'Hut'),
  s('nuke', 'CT', 'Other', 'smoke', 'Outside smoke', 'CT Spawn', 'Outside', { purpose: 'Slows an outside push.' }),
  s('nuke', 'CT', 'B', 'molotov', 'Ramp molotov', 'Lower', 'Ramp'),

  // Ancient
  s('ancient', 'T', 'A', 'smoke', 'A CT smoke', 'A Main', 'CT Spawn'),
  s('ancient', 'T', 'A', 'smoke', 'Temple smoke', 'A Main', 'Temple'),
  s('ancient', 'T', 'A', 'smoke', 'Elbow smoke', 'Mid', 'Elbow'),
  s('ancient', 'T', 'Mid', 'smoke', 'Donut smoke', 'Mid', 'Donut'),
  s('ancient', 'T', 'B', 'smoke', 'Cave smoke', 'B Lane', 'Cave'),
  s('ancient', 'T', 'B', 'flash', 'B ramp popflash', 'B Lane', 'B Ramp'),
  s('ancient', 'CT', 'B', 'molotov', 'B ramp molotov', 'B Site', 'B Ramp'),
  s('ancient', 'CT', 'A', 'molotov', 'A main molotov', 'A Site', 'A Main'),

  // Anubis
  s('anubis', 'T', 'A', 'smoke', 'Heaven smoke', 'A Main', 'Heaven'),
  s('anubis', 'T', 'A', 'smoke', 'A connector smoke', 'A Main', 'A Connector'),
  s('anubis', 'T', 'Mid', 'smoke', 'Bridge smoke', 'Mid', 'Bridge'),
  s('anubis', 'T', 'B', 'smoke', 'B CT smoke', 'B Main', 'CT Spawn'),
  s('anubis', 'T', 'B', 'smoke', 'B connector smoke', 'B Main', 'B Connector'),
  s('anubis', 'T', 'B', 'flash', 'B main popflash', 'B Main', 'B Site'),
  s('anubis', 'CT', 'B', 'molotov', 'B main molotov', 'B Site', 'B Main'),

  // Train
  s('train', 'T', 'A', 'smoke', 'Connector smoke', 'T Spawn', 'Connector'),
  s('train', 'T', 'A', 'smoke', 'Sandwich smoke', 'Ivy', 'Sandwich'),
  s('train', 'T', 'A', 'smoke', 'Heaven smoke', 'T Main', 'Heaven'),
  s('train', 'T', 'A', 'flash', 'Ivy popflash', 'Ivy', 'A Site'),
  s('train', 'T', 'B', 'smoke', 'B CT smoke', 'B Halls', 'CT Spawn'),
  s('train', 'T', 'B', 'smoke', 'Upper B smoke', 'B Halls', 'Upper B'),
  s('train', 'CT', 'A', 'molotov', 'Ivy molotov', 'A Site', 'Ivy'),

  // Overpass
  s('overpass', 'T', 'B', 'smoke', 'Heaven smoke', 'Monster', 'Heaven'),
  s('overpass', 'T', 'B', 'smoke', 'Bank smoke', 'Monster', 'Bank'),
  s('overpass', 'T', 'B', 'molotov', 'Pillar molotov', 'Monster', 'Pillar'),
  s('overpass', 'T', 'A', 'smoke', 'Truck smoke', 'Long A', 'Truck'),
  s('overpass', 'T', 'A', 'smoke', 'A connector smoke', 'Long A', 'Connector'),
  s('overpass', 'T', 'A', 'flash', 'Long A popflash', 'Toilets', 'Long A'),
  s('overpass', 'CT', 'B', 'molotov', 'Monster molotov', 'B Site', 'Monster'),

  // Vertigo
  s('vertigo', 'T', 'A', 'smoke', 'A CT smoke', 'A Ramp', 'CT Spawn'),
  s('vertigo', 'T', 'A', 'smoke', 'Elevator smoke', 'A Ramp', 'Elevator'),
  s('vertigo', 'T', 'B', 'smoke', 'B CT smoke', 'B Stairs', 'CT Spawn'),
  s('vertigo', 'T', 'B', 'molotov', 'Generator molotov', 'B Stairs', 'Generator'),
  s('vertigo', 'CT', 'A', 'molotov', 'A ramp molotov', 'A Site', 'A Ramp'),
];
