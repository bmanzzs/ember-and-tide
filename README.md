# Ember & Tide

A luminous two-player online co-op elemental adventure across five floating sanctuaries (~50 to 65 minute beatable campaign).

## How to Play Together Across the Country (Zero Setup)

### Option A: Single-File Discord Drop (No Installs Needed for Your Brother!)
1. Send **`release/Ember-and-Tide.html`** (~715 KB) to your brother on Discord.
2. Both of you double-click **`Ember-and-Tide.html`** to open it in Chrome or Edge.
3. **Player 1 (Host):** Click **Host Online Co-op**, pick **Ember** or **Tide**, and read the 6-character **Room Code** to your brother.
4. **Player 2 (Guest):** Type the Room Code and click **Join Brother**.
5. Once connected (Direct WebRTC P2P with automatic encrypted relay fallback, zero port forwarding), click **Launch Co-op Odyssey Together!**

### Option B: Run Locally with Dev Server
1. Double-click **`play.bat`** (or run `npm install` then `npm run dev`).
2. Open `http://localhost:5173` in Chrome or Edge and host/join with your Room Code.

### Solo / Drop-In Co-op
Click **Play with AI Spirit** (or launch your hosted room right away) to play with a smart AI partner that helps solve puzzles, primes elemental combos, and revives you. Your brother can drop in anytime using your Room Code.

---

## Controls (Keyboard + Mouse or Gamepad)

| Action | Keyboard & Mouse | Xbox / Controller |
|---|---|---|
| Move | `W A S D` or Arrow Keys | Left Stick |
| Aim | Mouse Cursor | Right Stick |
| Primary Cast / Hold for Beam or Stream | `Left Click` (or `J`) | `RT` or `X` |
| Signature Skill (**Pyre Slam** / **Frost Prism**) | `Right Click` (or `K`) | `LT` or `B` |
| Elemental Dash | `Space` or `Shift` | `A` or `LB` |
| **Aurora Bond** (Co-op Tether, Deflect, Rescue) | Hold `E` (or Middle Click) | Hold `RB` |
| Contextual Ping | `Q` | `Y` |
| Pause & Settings | `Esc` | Menu / `Esc` |

---

## Five Co-op Elemental Combos

1. **Steam Detonation + Geyser Launch:** Tide wets enemies or spawns a Water Puddle, then Ember strikes with Fire or Pyre Slam to trigger a booming Steam Blast and spawn a rising **Steam Geyser** that launches either brother skyward.
2. **Crystal Shatter (3x Crit):** Tide freezes soaked enemies solid with **Frost Prism (`RMB`)**, then Ember shatters them for massive AoE crystalline damage.
3. **Obsidian Quench:** Tide holds `LMB` (**Hydro Stream**) over molten magma canals or Lava Beetles to harden them into iridescent solid **Obsidian Bridges** and vulnerable stone shells.
4. **Prism Refraction:** Tide places a **Frost Prism (`RMB`)**, then Ember holds `LMB` (**Solar Beam**) into it (or aligns it with a Sun Emitter) to bend a shield-piercing **Prismatic Laser** around corners and shatter Mirror Wards.
5. **Aurora Deflect & Brother Rescue (`E`):** Hold `E` near your brother to weave the braided Gold-and-Teal Aurora Ribbon between you. Glowing deflectable boss orbs that hit the ribbon bounce straight back at the boss for massive stagger damage, and holding `E` winches and revives a downed brother safely.

---

## The Five-Act Campaign (15 Handcrafted Zones)

- **Act I: The Sunken Orchard** (3 zones + Boss: *The Overgrown Bellkeeper* + Hearth Shrine I)
- **Act II: The Glassworks Foundry** (3 zones + Gilded Magma Barge + Boss: *Ignis-VI, The Kiln Sovereign* + Hearth Shrine II)
- **Act III: The Moonlit Cathedral** (3 zones + Divided Nave Co-op Sanctuary + Boss: *Thalassa, The Tideweaver* + Hearth Shrine III)
- **Act IV: The Cloud-Clockwork Spire** (3 zones + Rotating Gear Bridges + Sky Elevator + Boss Duo: *Sol & Mare* + Hearth Shrine IV)
- **Act V: The Shattered Sundial** (Eclipse Promenade + 3-Phase Final Boss: *Solstice, The Twin-Crowned Eclipse* + Interactive Dawn Epilogue & Expedition Chronicle)

## Build & Verify Commands

```bash
npm run typecheck
npm test
npm run build:all
```
