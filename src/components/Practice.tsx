import { useMemo, useState } from 'react';
import { MAPS } from '../data/maps';

const GROUPS: { id: string; label: string; lines: string[]; on: boolean }[] = [
  { id: 'base', label: 'Cheats, no bots, endless round', on: true, lines: [
    'sv_cheats 1', 'bot_kick', 'mp_limitteams 0', 'mp_autoteambalance 0', 'mp_freezetime 0',
    'mp_roundtime 60', 'mp_roundtime_defuse 60', 'mp_roundtime_hostage 60', 'mp_warmup_end',
  ] },
  { id: 'money', label: 'Max money, buy anywhere', on: true, lines: [
    'mp_maxmoney 60000', 'mp_startmoney 60000', 'mp_buytime 9999', 'mp_buy_anywhere 1',
  ] },
  { id: 'nades', label: 'Infinite grenades + trajectory preview', on: true, lines: [
    'sv_infinite_ammo 1', 'ammo_grenade_limit_total 5', 'sv_grenade_trajectory_prac_pipreview 1',
  ] },
  { id: 'respawn', label: 'Respawn on death', on: true, lines: [
    'mp_respawn_on_death_ct 1', 'mp_respawn_on_death_t 1',
  ] },
  { id: 'impacts', label: 'Show bullet impacts', on: false, lines: ['sv_showimpacts 1'] },
  { id: 'binds', label: 'Binds: N = noclip, X = rethrow last grenade', on: true, lines: [
    'bind "n" "noclip"', 'bind "x" "sv_rethrow_last_grenade"',
  ] },
];

export function Practice() {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(GROUPS.map((g) => [g.id, g.on])));
  const [copied, setCopied] = useState(false);

  const cfg = useMemo(
    () => [...GROUPS.filter((g) => on[g.id]).flatMap((g) => g.lines), 'mp_restartgame 1'].join('\n'),
    [on],
  );

  const copy = async () => {
    await navigator.clipboard.writeText(cfg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([cfg + '\n'], { type: 'text/plain' }));
    a.download = 'prac.cfg';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <section className="practice">
      <h1>Practice config</h1>
      <p className="lead">
        Learn lineups on a private server. Pick what you want, download <code>prac.cfg</code>, then follow the steps.
      </p>
      <div className="practice-grid">
        <div>
          {GROUPS.map((g) => (
            <label key={g.id} className="check">
              <input type="checkbox" checked={on[g.id]} onChange={(e) => setOn({ ...on, [g.id]: e.target.checked })} />
              {g.label}
            </label>
          ))}
          <ol className="steps">
            <li>
              Put <code>prac.cfg</code> in <code>Counter-Strike Global Offensive\game\csgo\cfg\</code>.
            </li>
            <li>Turn on the developer console in CS2 settings (Game › Enable Developer Console).</li>
            <li>
              Start the map from the console, for example <code>map {MAPS[0].file}</code>.
            </li>
            <li>
              Type <code>exec prac</code>.
            </li>
            <li>
              On a lineup with a saved setpos, press <b>Copy setpos</b> and paste it in the console to stand exactly on the spot.
            </li>
          </ol>
        </div>
        <div className="cfg">
          <pre>{cfg}</pre>
          <div className="row">
            <button className="btn primary" onClick={download}>
              Download prac.cfg
            </button>
            <button className="btn" onClick={copy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
