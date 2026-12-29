import * as THREE from 'three';
import type { GameMode, GraphicsQuality, PlayerRole, UpgradeId } from '../types';
import { CAMPAIGN_ZONES, UPGRADES } from '../world/campaign';
import type { GameSimulation } from '../sim/simulation';

export interface HudActions {
  onHost: () => void;
  onJoin: (code: string) => void;
  onPlaySolo: (role: PlayerRole, startZone: number) => void;
  onStartHosted: (startZone: number) => void;
  onSelectRole: (role: PlayerRole) => void;
  onCopyInvite: () => void;
  onBackToMenu: () => void;
  onPickUpgrade: (id: UpgradeId) => void;
  onSetQuality: (q: GraphicsQuality) => void;
  onToggleMute: () => void;
  onRestartZone: () => void;
  onTogglePause: () => void;
  onJumpZone: (idx: number) => void;
}

export class GameHud {
  private root: HTMLElement;
  private mode: GameMode = 'menu';
  private paused = false;
  private showChapters = false;
  private shrineTier: 1 | 2 | 3 | 4 = 1;

  public localRole: PlayerRole = 'ember';
  public netRole: 'offline' | 'host' | 'guest' = 'offline';
  public roomCode = '';
  public netStatus = 'Offline — AI Spirit Partner ready';
  public netConnected = false;
  public pingMs = 0;
  public quality: GraphicsQuality = 'high';
  public muted = false;
  public highestZone = 0;
  public savedZone = 0;

  private bannerTitle = '';
  private bannerSub = '';
  private bannerTimer = 0;
  private comboText = '';
  private comboColor = '#ffe08a';
  private comboTimer = 0;

  // Dynamic HUD nodes updated every frame without full DOM rebuild
  private hudOverlay: HTMLDivElement;
  private hudLiveLayer: HTMLDivElement;
  private hudCallouts: HTMLDivElement;
  private modalLayer: HTMLDivElement;

  // Persistent live HUD element references (never rebuilt 60fps so buttons always click cleanly!)
  private liveBuilt = false;
  private elAct!: HTMLElement;
  private elZone!: HTMLElement;
  private elObj!: HTMLElement;
  private elRelics!: HTMLElement;
  private elNet!: HTMLElement;
  private elBossWrap!: HTMLElement;
  private elBossName!: HTMLElement;
  private elBossSub!: HTMLElement;
  private elBossHp!: HTMLElement;
  private elBossShieldWrap!: HTMLElement;
  private elBossShield!: HTMLElement;
  private elBannerWrap!: HTMLElement;
  private elBannerTitle!: HTMLElement;
  private elBannerSub!: HTMLElement;
  private elComboToast!: HTMLElement;
  private elEmberLabel!: HTMLElement;
  private elEmberHpText!: HTMLElement;
  private elEmberHpBar!: HTMLElement;
  private elEmberEnBar!: HTMLElement;
  private elTideLabel!: HTMLElement;
  private elTideHpText!: HTMLElement;
  private elTideHpBar!: HTMLElement;
  private elTideEnBar!: HTMLElement;
  private elSlotKeys: HTMLElement[] = [];
  private elSlotNames: HTMLElement[] = [];
  private elSlotCds: HTMLElement[] = [];
  private elSlots: HTMLElement[] = [];

  constructor(container: HTMLElement, private actions: HudActions) {
    this.root = container;
    this.hudLiveLayer = document.createElement('div');
    this.hudCallouts = document.createElement('div');
    this.hudOverlay = document.createElement('div');
    this.modalLayer = document.createElement('div');
    this.root.append(this.hudLiveLayer, this.hudCallouts, this.hudOverlay, this.modalLayer);
    this.buildLiveHudSkeleton();
    this.renderScreen();
  }

  private buildLiveHudSkeleton(): void {
    if (this.liveBuilt) return;
    this.liveBuilt = true;
    this.hudLiveLayer.innerHTML = `
      <div class="hud-top-left">
        <div class="hud-act" id="hl-act"></div>
        <div class="hud-zone" id="hl-zone"></div>
        <div class="hud-objective" id="hl-obj"></div>
      </div>

      <div class="boss-hud" id="hl-boss" style="display:none;">
        <div class="boss-name" id="hl-bname"></div>
        <div class="boss-sub" id="hl-bsub"></div>
        <div class="bar-track"><div class="bar-fill boss-fill" id="hl-bhp" style="width:100%"></div></div>
        <div class="bar-track" id="hl-bsh-wrap" style="height:5px;margin-top:4px;display:none;">
          <div class="bar-fill boss-shield-fill" id="hl-bsh" style="width:0%"></div>
        </div>
      </div>

      <div class="hud-top-right">
        <div class="hud-chip" id="hl-relics">✦ 0/10</div>
        <div class="hud-chip" id="hl-net"></div>
        <button class="hud-chip hud-chip-btn" id="hud-pause-btn" type="button">☰ Menu (Esc)</button>
      </div>

      <div class="center-banner" id="hl-banner" style="display:none;">
        <div class="center-banner-title" id="hl-btitle"></div>
        <div class="center-banner-sub" id="hl-bsub2"></div>
      </div>

      <div class="combo-toast" id="hl-combo" style="display:none;"></div>

      <div class="hud-bottom">
        <div class="spirit-panel ember">
          <div class="spirit-header">
            <span style="color:var(--ember);" id="hl-elbl">🔥 EMBER</span>
            <span id="hl-ehp-txt">100/100</span>
          </div>
          <div class="bar-track"><div class="bar-fill hp-ember" id="hl-ehp" style="width:100%"></div></div>
          <div class="bar-track" style="height:5px;margin-top:4px;"><div class="bar-fill energy-fill" id="hl-een" style="width:100%"></div></div>
        </div>

        <div class="ability-dock">
          ${[0, 1, 2, 3, 4]
            .map(
              (i) => `
            <div class="ability-slot ready" id="hl-slot-${i}">
              <div class="ability-key" id="hl-skey-${i}"></div>
              <div class="ability-name" id="hl-sname-${i}"></div>
              <div class="ability-cd" id="hl-scd-${i}" style="display:none;"></div>
            </div>
          `,
            )
            .join('')}
        </div>

        <div class="spirit-panel tide">
          <div class="spirit-header">
            <span style="color:var(--tide);" id="hl-tlbl">💧 TIDE</span>
            <span id="hl-thp-txt">100/100</span>
          </div>
          <div class="bar-track"><div class="bar-fill hp-tide" id="hl-thp" style="width:100%"></div></div>
          <div class="bar-track" style="height:5px;margin-top:4px;"><div class="bar-fill energy-fill" id="hl-ten" style="width:100%"></div></div>
        </div>
      </div>
    `;

    const q = <T extends HTMLElement>(id: string) => this.hudLiveLayer.querySelector<T>(id)!;
    this.elAct = q('#hl-act');
    this.elZone = q('#hl-zone');
    this.elObj = q('#hl-obj');
    this.elRelics = q('#hl-relics');
    this.elNet = q('#hl-net');
    this.elBossWrap = q('#hl-boss');
    this.elBossName = q('#hl-bname');
    this.elBossSub = q('#hl-bsub');
    this.elBossHp = q('#hl-bhp');
    this.elBossShieldWrap = q('#hl-bsh-wrap');
    this.elBossShield = q('#hl-bsh');
    this.elBannerWrap = q('#hl-banner');
    this.elBannerTitle = q('#hl-btitle');
    this.elBannerSub = q('#hl-bsub2');
    this.elComboToast = q('#hl-combo');
    this.elEmberLabel = q('#hl-elbl');
    this.elEmberHpText = q('#hl-ehp-txt');
    this.elEmberHpBar = q('#hl-ehp');
    this.elEmberEnBar = q('#hl-een');
    this.elTideLabel = q('#hl-tlbl');
    this.elTideHpText = q('#hl-thp-txt');
    this.elTideHpBar = q('#hl-thp');
    this.elTideEnBar = q('#hl-ten');
    for (let i = 0; i < 5; i++) {
      this.elSlots.push(q(`#hl-slot-${i}`));
      this.elSlotKeys.push(q(`#hl-skey-${i}`));
      this.elSlotNames.push(q(`#hl-sname-${i}`));
      this.elSlotCds.push(q(`#hl-scd-${i}`));
    }
    q('#hud-pause-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      this.actions.onTogglePause();
    });
  }

  public setMode(mode: GameMode, shrineTier?: 1 | 2 | 3 | 4): void {
    this.mode = mode;
    if (shrineTier) this.shrineTier = shrineTier;
    this.paused = false;
    this.renderScreen();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.renderPauseModal();
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public showBanner(title: string, sub = '', duration = 3.2): void {
    this.bannerTitle = title;
    this.bannerSub = sub;
    this.bannerTimer = duration;
  }

  public showComboToast(text: string, color = '#ffe08a'): void {
    this.comboText = text;
    this.comboColor = color;
    this.comboTimer = 1.8;
  }

  public refreshLobby(): void {
    if (this.mode === 'menu' || this.mode === 'lobby') {
      this.renderScreen();
    }
  }

  private renderScreen(): void {
    this.hudOverlay.innerHTML = '';
    this.modalLayer.innerHTML = '';
    if (this.mode === 'playing') {
      this.hudLiveLayer.style.display = 'block';
      return;
    }
    this.hudLiveLayer.style.display = 'none';
    this.hudCallouts.innerHTML = '';

    if (this.mode === 'menu') {
      this.renderTitleScreen();
    } else if (this.mode === 'lobby') {
      this.renderLobbyScreen();
    } else if (this.mode === 'shrine') {
      this.renderShrineScreen();
    } else if (this.mode === 'victory') {
      this.renderVictoryScreen();
    }
  }

  private renderTitleScreen(): void {
    const wrap = document.createElement('div');
    wrap.className = 'screen-overlay';
    const hasResume = this.savedZone > 0;
    const resumeZoneName = CAMPAIGN_ZONES[this.savedZone]?.name ?? 'Act I';

    wrap.innerHTML = `
      <div class="title-crest">
        <div class="title-eyebrow">A Two-Player Elemental Odyssey</div>
        <h1 class="title-logo">EMBER &amp; TIDE</h1>
        <div class="title-sub">Five Floating Sanctuaries • One-Hour Co-op Campaign • Direct Online P2P</div>
      </div>

      <div class="glass-card">
        <div class="btn-row">
          <button class="btn btn-ember" id="btn-host">Host Online Co-op</button>
          <button class="btn btn-tide" id="btn-solo">${hasResume ? `Resume (${resumeZoneName})` : 'Play with AI Spirit'}</button>
        </div>

        <div class="join-bar">
          <input class="code-input" id="join-code" maxlength="8" placeholder="ROOM CODE" autocomplete="off" />
          <button class="btn btn-harmonic" style="flex:0 0 155px;" id="btn-join">Join Brother</button>
        </div>

        <div class="divider"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12.5px;color:var(--text-muted);">
            Play across the country with zero setup, or start now and let your brother drop in anytime.
          </span>
          <button class="btn" style="flex:0 0 auto;min-width:0;padding:7px 12px;font-size:12px;" id="btn-chapters">
            ${this.showChapters ? 'Hide Chapters' : 'Chapter Select'}
          </button>
        </div>

        ${this.showChapters ? this.buildChaptersHtml() : ''}
      </div>
    `;

    this.hudOverlay.appendChild(wrap);

    wrap.querySelector('#btn-host')?.addEventListener('click', () => this.actions.onHost());
    wrap.querySelector('#btn-solo')?.addEventListener('click', () =>
      this.actions.onPlaySolo(this.localRole, hasResume ? this.savedZone : 0),
    );
    const joinInput = wrap.querySelector('#join-code') as HTMLInputElement;
    wrap.querySelector('#btn-join')?.addEventListener('click', () => {
      const code = joinInput.value.trim().toUpperCase();
      if (code.length >= 3) this.actions.onJoin(code);
    });
    joinInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const code = joinInput.value.trim().toUpperCase();
        if (code.length >= 3) this.actions.onJoin(code);
      }
    });
    wrap.querySelector('#btn-chapters')?.addEventListener('click', () => {
      this.showChapters = !this.showChapters;
      this.renderScreen();
    });
    wrap.querySelectorAll<HTMLButtonElement>('[data-zone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.zone);
        this.actions.onPlaySolo(this.localRole, idx);
      });
    });
  }

  private buildChaptersHtml(): string {
    const items = CAMPAIGN_ZONES.map(
      (z) => `
      <button class="chapter-btn" data-zone="${z.index}">
        <div style="color:var(--gold);font-size:10px;letter-spacing:0.1em;">ACT ${z.act} • ${z.zoneInAct}/3</div>
        <div style="font-weight:700;margin-top:2px;">${z.name}</div>
      </button>
    `,
    ).join('');
    return `<div class="chapter-grid">${items}</div>`;
  }

  private renderLobbyScreen(): void {
    const wrap = document.createElement('div');
    wrap.className = 'screen-overlay centered';
    const isHost = this.netRole === 'host';
    const partnerRole: PlayerRole = this.localRole === 'ember' ? 'tide' : 'ember';

    wrap.innerHTML = `
      <div class="glass-card wide">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div class="hud-act">${isHost ? 'Hosting Online Co-op Room' : 'Joining Online Co-op Room'}</div>
            <div style="font-family:var(--serif);font-size:24px;font-weight:700;">Twin Spirits Lobby</div>
          </div>
          <div class="status-pill">
            <span class="dot ${this.netConnected ? 'online' : ''}"></span>
            <span>${this.netStatus}</span>
          </div>
        </div>

        <div class="room-code-display">${this.roomCode || '------'}</div>

        <div class="btn-row" style="margin-bottom:14px;">
          <button class="btn" id="btn-copy">Copy Room Code &amp; Link</button>
          <button class="btn" id="btn-back">Leave Room</button>
        </div>

        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">
          Choose your Spirit (${isHost ? 'click to swap roles' : 'Host sets roles'}):
        </div>

        <div class="role-grid">
          <div class="role-card ${this.localRole === 'ember' ? 'active-ember' : ''}" id="pick-ember">
            <div class="role-title" style="color:var(--ember);">🔥 EMBER — Forge Spirit</div>
            <div class="role-desc">
              <strong>LMB:</strong> Solar Bolts / Hold for Solar Beam<br/>
              <strong>RMB:</strong> Pyre Slam (detonates Steam &amp; 3x Crystal Shatter)<br/>
              <strong>World:</strong> Lights Braziers, Melts Ice Seals, Stokes Furnace
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:var(--gold);">
              ${this.localRole === 'ember' ? '★ YOU' : this.netConnected ? '★ BROTHER' : 'AI Spirit until Brother joins'}
            </div>
          </div>

          <div class="role-card ${this.localRole === 'tide' ? 'active-tide' : ''}" id="pick-tide">
            <div class="role-title" style="color:var(--tide);">💧 TIDE — Sea-Glass Spirit</div>
            <div class="role-desc">
              <strong>LMB:</strong> Tidal Orbs / Hold for Hydro Stream<br/>
              <strong>RMB:</strong> Frost Prism &amp; Cryo Nova (freezes foes &amp; bends Solar Beams)<br/>
              <strong>World:</strong> Quenches Lava into Obsidian, Freezes Waterfalls, Locks Gears
            </div>
            <div style="margin-top:8px;font-size:11.5px;color:var(--tide);">
              ${this.localRole === 'tide' ? '★ YOU' : this.netConnected ? '★ BROTHER' : 'AI Spirit until Brother joins'}
            </div>
          </div>
        </div>

        <div class="divider"></div>

        ${
          isHost
            ? `
          <div class="btn-row">
            <button class="btn btn-harmonic" id="btn-launch">
              ${this.netConnected ? 'Launch Co-op Odyssey Together!' : 'Launch Now (Brother Can Drop In Anytime)'}
            </button>
            ${
              this.savedZone > 0
                ? `<button class="btn" id="btn-resume-coop">Resume ${CAMPAIGN_ZONES[this.savedZone].name}</button>`
                : ''
            }
          </div>
          `
            : `
          <div style="text-align:center;font-size:14px;color:var(--gold);padding:8px 0;">
            ${
              this.netConnected
                ? `Connected as ${this.localRole.toUpperCase()}! Waiting for your brother (${partnerRole.toUpperCase()}) to start…`
                : 'Connecting across the Sundial Isles… make sure your brother has the room open.'
            }
          </div>
          `
        }
      </div>
    `;

    this.hudOverlay.appendChild(wrap);
    wrap.querySelector('#btn-copy')?.addEventListener('click', () => this.actions.onCopyInvite());
    wrap.querySelector('#btn-back')?.addEventListener('click', () => this.actions.onBackToMenu());
    wrap.querySelector('#btn-launch')?.addEventListener('click', () => this.actions.onStartHosted(0));
    wrap.querySelector('#btn-resume-coop')?.addEventListener('click', () => this.actions.onStartHosted(this.savedZone));
    if (isHost) {
      wrap.querySelector('#pick-ember')?.addEventListener('click', () => this.actions.onSelectRole('ember'));
      wrap.querySelector('#pick-tide')?.addEventListener('click', () => this.actions.onSelectRole('tide'));
    }
  }

  private renderShrineScreen(): void {
    const choices = UPGRADES.filter((u) => u.tier === this.shrineTier);
    const wrap = document.createElement('div');
    wrap.className = 'screen-overlay centered';
    wrap.innerHTML = `
      <div class="glass-card wide" style="text-align:center;">
        <div class="title-eyebrow">Hearth Shrine Blessing • Act ${this.shrineTier} Complete</div>
        <h2 style="font-family:var(--serif);font-size:30px;margin:4px 0 8px;color:var(--gold);">
          Choose a Harmonic Blessing
        </h2>
        <div style="font-size:14px;color:var(--text-muted);">
          This blessing empowers <strong>both Ember and Tide</strong> for the remainder of the expedition.
        </div>
        <div class="upgrade-grid">
          ${choices
            .map(
              (u) => `
            <button class="upgrade-card" data-upg="${u.id}">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.16em;color:${
                u.accent === 'ember' ? 'var(--ember)' : u.accent === 'tide' ? 'var(--tide)' : 'var(--gold)'
              };">${u.subtitle}</div>
              <div style="font-family:var(--serif);font-size:22px;font-weight:700;margin:6px 0 8px;color:#fff;">${u.name}</div>
              <div style="font-size:13.5px;color:var(--text-muted);line-height:1.5;">${u.description}</div>
            </button>
          `,
            )
            .join('')}
        </div>
      </div>
    `;
    this.hudOverlay.appendChild(wrap);
    wrap.querySelectorAll<HTMLButtonElement>('[data-upg]').forEach((btn) => {
      btn.addEventListener('click', () => this.actions.onPickUpgrade(btn.dataset.upg as UpgradeId));
    });
  }

  private renderVictoryScreen(): void {
    const st = this.lastStats;
    const mins = Math.floor((st?.elapsedSec ?? 0) / 60);
    const secs = Math.floor((st?.elapsedSec ?? 0) % 60);
    const timeStr = `${mins}m ${String(secs).padStart(2, '0')}s`;

    const emberTitle =
      (st?.steamBlasts ?? 0) >= 8 ? 'Master Steam Alchemist' : (st?.crystalShatters ?? 0) >= 4 ? 'Forge Shatterer' : 'Keeper of the Sun Flame';
    const tideTitle =
      (st?.projectilesDeflected ?? 0) >= 3 ? 'Aurora Volley Champion' : (st?.obsidiansQuenched ?? 0) >= 3 ? 'Obsidian Architect' : 'Weaver of Starlight Tides';

    const wrap = document.createElement('div');
    wrap.className = 'screen-overlay centered';
    wrap.innerHTML = `
      <div class="glass-card wide" style="text-align:center;">
        <div class="title-eyebrow">The Great Sundial Beacon Is Lit</div>
        <h1 class="title-logo" style="font-size:clamp(34px,5vw,56px);">DAWN RESTORED</h1>
        <div style="font-size:14.5px;color:var(--text-muted);margin-top:6px;">
          Fire and Sea flow in harmony across all five Sundial Isles.
        </div>

        <div class="stats-grid">
          <div class="stat-tile"><div class="stat-val">${timeStr}</div><div class="stat-lbl">Completion Time</div></div>
          <div class="stat-tile"><div class="stat-val">${st?.relicsFound.length ?? 0} / 10</div><div class="stat-lbl">Relics Found</div></div>
          <div class="stat-tile"><div class="stat-val">${st?.steamBlasts ?? 0}</div><div class="stat-lbl">Steam Blasts</div></div>
          <div class="stat-tile"><div class="stat-val">${st?.crystalShatters ?? 0}</div><div class="stat-lbl">Crystal Shatters</div></div>
          <div class="stat-tile"><div class="stat-val">${st?.projectilesDeflected ?? 0}</div><div class="stat-lbl">Aurora Deflects</div></div>
          <div class="stat-tile"><div class="stat-val">${st?.brotherRevives ?? 0}</div><div class="stat-lbl">Brother Rescues</div></div>
        </div>

        <div class="role-grid" style="text-align:left;">
          <div class="role-card active-ember">
            <div style="font-size:11px;letter-spacing:0.14em;color:var(--gold);">EMBER HONOR</div>
            <div class="role-title" style="color:var(--ember);">${emberTitle}</div>
          </div>
          <div class="role-card active-tide">
            <div style="font-size:11px;letter-spacing:0.14em;color:var(--gold);">TIDE HONOR</div>
            <div class="role-title" style="color:var(--tide);">${tideTitle}</div>
          </div>
        </div>

        <div class="btn-row" style="margin-top:14px;">
          <button class="btn btn-harmonic" id="btn-victory-menu">Return to Title &amp; Chapter Select</button>
        </div>
      </div>
    `;
    this.hudOverlay.appendChild(wrap);
    wrap.querySelector('#btn-victory-menu')?.addEventListener('click', () => this.actions.onBackToMenu());
  }

  private renderPauseModal(): void {
    this.modalLayer.innerHTML = '';
    if (!this.paused || this.mode !== 'playing') return;
    const wrap = document.createElement('div');
    wrap.className = 'screen-overlay centered';
    wrap.innerHTML = `
      <div class="glass-card wide">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div class="hud-act">Expedition Paused</div>
            <div style="font-family:var(--serif);font-size:24px;font-weight:700;">Controls &amp; Settings</div>
          </div>
          <button class="btn btn-harmonic" style="flex:0 0 130px;" id="p-resume">Resume</button>
        </div>

        <div class="combo-cheat">
          <div><strong>STEAM BLAST:</strong> Tide wets foes/puddle -> Ember hits with Fire (spawns launch Geyser!)</div>
          <div><strong>CRYSTAL SHATTER 3x:</strong> Tide freezes wet foes (RMB) -> Ember smashes with Fire!</div>
          <div><strong>PRISM BEAM:</strong> Tide places Frost Prism (RMB) -> Ember holds LMB Solar Beam into it!</div>
          <div><strong>AURORA DEFLECT (E):</strong> Hold E near your brother to bounce glowing boss orbs back!</div>
          <div><strong>OBSIDIAN QUENCH:</strong> Tide holds LMB Hydro Stream on lava to forge solid Obsidian bridges!</div>
          <div><strong>BROTHER RESCUE:</strong> Walk close or hold E to winch &amp; revive your downed brother!</div>
        </div>

        <div class="divider"></div>

        <div class="btn-row" style="margin-bottom:10px;">
          <button class="btn" id="p-qual">Graphics: ${this.quality.toUpperCase()}</button>
          <button class="btn" id="p-mute">Audio: ${this.muted ? 'MUTED' : 'ON'}</button>
          <button class="btn" id="p-swap">Swap Role (Ember ↔ Tide)</button>
        </div>

        <div class="btn-row">
          ${this.roomCode ? `<button class="btn" id="p-copy">Copy Room Code (${this.roomCode})</button>` : ''}
          <button class="btn" id="p-restart">Restart Current Zone</button>
          <button class="btn" id="p-menu">Title Screen</button>
        </div>
      </div>
    `;
    this.modalLayer.appendChild(wrap);
    wrap.querySelector('#p-resume')?.addEventListener('click', () => this.actions.onTogglePause());
    wrap.querySelector('#p-qual')?.addEventListener('click', () => {
      const next: GraphicsQuality = this.quality === 'ultra' ? 'high' : this.quality === 'high' ? 'balanced' : 'ultra';
      this.actions.onSetQuality(next);
      this.renderPauseModal();
    });
    wrap.querySelector('#p-mute')?.addEventListener('click', () => {
      this.actions.onToggleMute();
      this.renderPauseModal();
    });
    wrap.querySelector('#p-swap')?.addEventListener('click', () => {
      this.actions.onSelectRole(this.localRole === 'ember' ? 'tide' : 'ember');
      this.renderPauseModal();
    });
    wrap.querySelector('#p-copy')?.addEventListener('click', () => this.actions.onCopyInvite());
    wrap.querySelector('#p-restart')?.addEventListener('click', () => {
      this.actions.onRestartZone();
      this.actions.onTogglePause();
    });
    wrap.querySelector('#p-menu')?.addEventListener('click', () => this.actions.onBackToMenu());
  }

  private lastStats: GameSimulation['stats'] | null = null;
  private projVec = new THREE.Vector3();

  public updateLiveHud(dt: number, sim: GameSimulation, camera: THREE.Camera, usingGamepad: boolean): void {
    this.lastStats = sim.stats;
    if (this.mode !== 'playing') return;

    if (this.bannerTimer > 0) this.bannerTimer = Math.max(0, this.bannerTimer - dt);
    if (this.comboTimer > 0) this.comboTimer = Math.max(0, this.comboTimer - dt);

    const local = sim.getPlayer(this.localRole);
    const partner = sim.getPartner(this.localRole);

    this.elAct.textContent = `${sim.zone.actName} • Zone ${sim.zone.index + 1}/15`;
    this.elZone.textContent = sim.zone.name;
    this.elObj.textContent = sim.zone.objective;
    this.elRelics.textContent = `✦ ${sim.stats.relicsFound.length}/10`;

    const netHtml = this.netConnected
      ? `<span class="dot online"></span> Co-op ${this.pingMs > 0 ? `${this.pingMs}ms` : 'Live'}`
      : this.roomCode
        ? `<span class="dot"></span> Room ${this.roomCode}`
        : `<span class="dot"></span> AI Partner`;
    if (this.elNet.innerHTML !== netHtml) this.elNet.innerHTML = netHtml;

    // Boss Bar
    if (sim.boss && !sim.boss.defeated && sim.bossTriggered) {
      const totalHp =
        sim.boss.kind === 'twin_wardens'
          ? Math.max(0, sim.boss.hp) + Math.max(0, sim.boss.twinHp ?? 0)
          : Math.max(0, sim.boss.hp);
      const totalMax =
        sim.boss.kind === 'twin_wardens' ? sim.boss.maxHp + (sim.boss.twinMaxHp ?? 0) : sim.boss.maxHp;
      const hpPct = Math.max(0, Math.min(100, (totalHp / Math.max(1, totalMax)) * 100));
      const shieldPct =
        sim.boss.shieldMaxHp > 0 && sim.boss.shieldType !== 'none'
          ? Math.max(0, Math.min(100, (sim.boss.shieldHp / sim.boss.shieldMaxHp) * 100))
          : 0;
      const wardHint =
        shieldPct > 0
          ? sim.boss.shieldType === 'solar'
            ? ' • Solar Ward (Tide Breaks!)'
            : sim.boss.shieldType === 'lunar'
              ? ' • Lunar Ward (Ember Breaks!)'
              : sim.boss.shieldType === 'mirror'
                ? ' • Mirror Ward (Refract Prism Beam!)'
                : ' • Bronze Ward (Ring Bells or Steam Blast!)'
          : '';
      this.elBossWrap.style.display = 'block';
      this.elBossName.textContent = sim.boss.name;
      this.elBossSub.textContent = `Phase ${sim.boss.phase}/${sim.boss.maxPhases}${wardHint}`;
      this.elBossHp.style.width = `${hpPct.toFixed(1)}%`;
      this.elBossShieldWrap.style.display = shieldPct > 0 ? 'block' : 'none';
      this.elBossShield.style.width = `${shieldPct.toFixed(1)}%`;
    } else {
      this.elBossWrap.style.display = 'none';
    }

    // Center Banner & Combo Toast
    if (this.bannerTimer > 0) {
      this.elBannerWrap.style.display = 'block';
      this.elBannerTitle.textContent = this.bannerTitle;
      this.elBannerSub.textContent = this.bannerSub;
    } else {
      this.elBannerWrap.style.display = 'none';
    }

    if (this.comboTimer > 0) {
      this.elComboToast.style.display = 'block';
      this.elComboToast.style.color = this.comboColor;
      this.elComboToast.textContent = this.comboText;
    } else {
      this.elComboToast.style.display = 'none';
    }

    // Spirit Bars
    const emberHpPct = Math.max(0, Math.min(100, (sim.ember.hp / sim.ember.maxHp) * 100));
    const tideHpPct = Math.max(0, Math.min(100, (sim.tide.hp / sim.tide.maxHp) * 100));
    this.elEmberLabel.textContent = `🔥 EMBER ${this.localRole === 'ember' ? '(YOU)' : sim.ember.isAI ? '(AI)' : '(BRO)'}`;
    this.elEmberHpText.textContent = sim.ember.downed ? 'DOWNED' : `${Math.ceil(sim.ember.hp)}/${sim.ember.maxHp}`;
    this.elEmberHpBar.style.width = `${emberHpPct.toFixed(0)}%`;
    this.elEmberEnBar.style.width = `${sim.ember.energy.toFixed(0)}%`;

    this.elTideLabel.textContent = `💧 TIDE ${this.localRole === 'tide' ? '(YOU)' : sim.tide.isAI ? '(AI)' : '(BRO)'}`;
    this.elTideHpText.textContent = sim.tide.downed ? 'DOWNED' : `${Math.ceil(sim.tide.hp)}/${sim.tide.maxHp}`;
    this.elTideHpBar.style.width = `${tideHpPct.toFixed(0)}%`;
    this.elTideEnBar.style.width = `${sim.tide.energy.toFixed(0)}%`;

    // Ability Dock
    const keys = usingGamepad ? ['RT', 'LT', 'A', 'RB', 'Y'] : ['LMB', 'RMB', 'SPACE', 'E', 'Q'];
    const names = [
      this.localRole === 'ember' ? 'Solar Beam' : 'Hydro Flow',
      this.localRole === 'ember' ? 'Pyre Slam' : 'Frost Prism',
      'Dash',
      'Aurora',
      'Ping',
    ];
    const cds = [0, local.skillCd, local.dashCd, 0, 0];
    for (let i = 0; i < 5; i++) {
      this.elSlotKeys[i].textContent = keys[i];
      this.elSlotNames[i].textContent = names[i];
      if (cds[i] > 0.05) {
        this.elSlotCds[i].style.display = 'flex';
        this.elSlotCds[i].textContent = cds[i].toFixed(1);
        this.elSlots[i].classList.remove('ready');
      } else {
        this.elSlotCds[i].style.display = 'none';
        this.elSlots[i].classList.add('ready');
      }
    }
    this.elSlots[3].style.borderColor = sim.bondActive ? '#ffe08a' : '';
    this.elSlots[3].style.background = sim.bondActive ? 'rgba(255,210,120,0.22)' : '';

    // Render projected screen-space Floating Callouts, Pings & Off-Screen Brother Compass!
    let calloutHtml = '';
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const c of sim.callouts) {
      this.projVec.set(c.x, c.y, c.z).project(camera);
      if (this.projVec.z > 1) continue;
      const sx = (this.projVec.x * 0.5 + 0.5) * w;
      const sy = (-this.projVec.y * 0.5 + 0.5) * h;
      const opacity = Math.min(1, c.life / 0.45);
      calloutHtml += `<div class="world-callout ${c.big ? 'big' : ''}" style="left:${sx.toFixed(0)}px;top:${sy.toFixed(0)}px;color:${c.color};opacity:${opacity.toFixed(2)};">${c.text}</div>`;
    }

    for (const pg of sim.pings) {
      this.projVec.set(pg.x, pg.y + 2.2, pg.z).project(camera);
      if (this.projVec.z > 1) continue;
      const sx = (this.projVec.x * 0.5 + 0.5) * w;
      const sy = (-this.projVec.y * 0.5 + 0.5) * h;
      const col = pg.role === 'ember' ? '#ff9a3c' : '#45f5ee';
      calloutHtml += `<div class="world-callout big" style="left:${sx.toFixed(0)}px;top:${sy.toFixed(0)}px;color:${col};">✦ ${pg.label}</div>`;
    }

    // Off-screen Brother Compass indicator
    this.projVec.set(partner.x, partner.y + 1.5, partner.z).project(camera);
    const offscreen =
      this.projVec.z > 1 ||
      this.projVec.x < -0.92 ||
      this.projVec.x > 0.92 ||
      this.projVec.y < -0.88 ||
      this.projVec.y > 0.88;
    if (offscreen) {
      const cx = Math.max(66, Math.min(w - 66, (this.projVec.x * 0.5 + 0.5) * w));
      const cy = Math.max(76, Math.min(h - 96, (-this.projVec.y * 0.5 + 0.5) * h));
      const bCol = partner.role === 'ember' ? '#ff9a3c' : '#45f5ee';
      calloutHtml += `<div class="brother-compass" style="left:${cx.toFixed(0)}px;top:${cy.toFixed(0)}px;border-color:${bCol};color:${bCol};">${partner.downed ? '⚠ RESCUE ' : '➤ '}${partner.role.toUpperCase()}</div>`;
    }

    this.hudCallouts.innerHTML = calloutHtml;
  }
}
