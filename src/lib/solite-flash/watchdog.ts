// R17: no action hangs. The page's clock for « nothing moved »: the limit depends on the step. Steps that report
// progress get 30 s. The single commands that report nothing while they run get esptool's own limit, a little more
// (so its more precise error wins the race): the chip erase 130 s, an MD5 of the flash 140 s (8 s per MB, 16 MB), and
// the check after the last block (the stub still erases and programs the last block, which can inflate to many MB of
// 0xFF, then hashes): a backstop of 10 minutes (esptool's 40 s per MB written plus 8 s per MB hashed). The save
// dialog's time is the visitor's, not the dongle's: no limit while it is open.
import type { Step } from "./actions.ts";

export type WatchStep = Step | "choose";

export const IDLE_MS = 30_000;
export const LIMITS: Partial<Record<WatchStep, number>> = {
  erase: 130_000,
  verify: 140_000,
  check: 600_000,
  choose: Infinity,
};

export class Watchdog {
  private last = 0;
  private step: WatchStep = "identify";
  private now: () => number;
  constructor(now: () => number = Date.now) {
    this.now = now;
  }

  /** Progress, or a new phase: restarts the clock. */
  touch(step: WatchStep): void {
    this.last = this.now();
    this.step = step;
  }

  limit(): number {
    return LIMITS[this.step] ?? IDLE_MS;
  }

  currentStep(): WatchStep {
    return this.step;
  }

  /** The limit that was passed, in ms, or null while all is well. */
  stalled(): number | null {
    const limit = this.limit();
    return this.now() - this.last > limit ? limit : null;
  }
}
