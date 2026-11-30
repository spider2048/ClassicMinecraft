interface BlockChange {
  p: number[];
  add?: boolean;
  bt: number;
}

interface StoredBlockChange {
  a: number;
  bt: number;
}

interface ChangedBlock {
  p: number[];
  add: boolean;
  bt: number;
}

interface SavedGameData {
  worldSeed: number | null;
  changedBlocks: Record<string, StoredBlockChange>;
  worldSize: number;
  version?: number;
}

export default class SaveGame {
  declare static instance: SaveGame | undefined;

  declare changedBlocks: Record<string, StoredBlockChange>;
  declare worldSeed: number | null;
  declare worldSize: number;
  declare timeout: number | null;
  declare version: number;

  constructor() {
    SaveGame.instance ||= this;

    this.changedBlocks = {};
    this.worldSeed = null;
    this.worldSize = 128;
    this.timeout = null;
    this.version = 0;
    this.loadDataIfExists();

    return SaveGame.instance!;
  }

  static getInstance(): SaveGame {
    if (SaveGame.instance === undefined) {
      SaveGame.instance = new SaveGame();
    }
    return SaveGame.instance!;
  }

  loadDataIfExists(): void {
    const savedGame = localStorage.getItem("savedGame");
    if (savedGame) {
      const parsed = JSON.parse(savedGame) as SavedGameData;
      this.worldSeed = parsed.worldSeed;
      this.changedBlocks = parsed.changedBlocks;
      this.worldSize = parsed.worldSize;
      this.version = parsed.version !== undefined ? parsed.version : 0;
    }
    if (this.version === 0) {
      this.clearData();
    }
  }

  gameSaved(): boolean {
    return !!this.worldSeed;
  }

  updateData(): void {
    const data = JSON.stringify({
      worldSeed: this.worldSeed,
      changedBlocks: this.changedBlocks,
      worldSize: this.worldSize,
      version: 1,
    });
    localStorage.setItem("savedGame", data);
  }

  clearData(): void {
    this.worldSeed = null;
    this.changedBlocks = {};
    this.updateData();
  }

  setWorldSeed(seed: number | null): void {
    this.worldSeed = seed;
    this.updateData();
  }

  getWorldSeed(): number | null {
    return this.worldSeed;
  }

  setWorldSize(size: number): void {
    this.worldSize = size;
    this.updateData();
  }

  getWorldSize(): number {
    return this.worldSize;
  }

  addBlockChange(change: BlockChange): void {
    const self = this;
    this.changedBlocks["p" + change.p[0] + "_" + change.p[1] + "_" + change.p[2]] = {
      a: change.add ? 1 : 0,
      bt: change.bt,
    };
    if (this.timeout === null) {
      this.timeout = setTimeout(function () {
        Date.now();
        self.updateData();
        self.timeout = null;
      }, 3000);
    }
  }

  getChangedBlocks(): ChangedBlock[] {
    const changedBlocks: ChangedBlock[] = [];
    for (const key in this.changedBlocks) {
      const coordinates = key.substr(1).split("_").map(function (part: string): number {
        return parseInt(part);
      });
      changedBlocks.push({
        p: coordinates,
        add: !!this.changedBlocks[key].a,
        bt: this.changedBlocks[key].bt,
      });
    }
    return changedBlocks;
  }
}
