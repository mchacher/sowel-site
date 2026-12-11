// esp_app_desc_t, at 0x20 of an app partition (after the 24-byte image header and the 8-byte first segment header):
// magic 0xABCD5432 (bytes 32 54 CD AB), then at +0x10 the version and at +0x30 the project name, 32 bytes each.

export const APP_DESC_OFFSET = 0x20;
/** Bytes to read from the start of an app partition to hold the whole descriptor's version and project name. */
export const APP_DESC_READ = APP_DESC_OFFSET + 0x50;

export interface AppDesc {
  version: string;
  project: string;
}

const text = (b: Uint8Array) => {
  const end = b.indexOf(0);
  return new TextDecoder().decode(end < 0 ? b : b.subarray(0, end));
};

/** `app` is the start of an app partition; null when there is no descriptor (erased flash, another format). */
export function parseAppDesc(app: Uint8Array): AppDesc | null {
  if (app.length < APP_DESC_READ) return null;
  const d = app.subarray(APP_DESC_OFFSET);
  if (d[0] !== 0x32 || d[1] !== 0x54 || d[2] !== 0xcd || d[3] !== 0xab) return null;
  return { version: text(d.subarray(0x10, 0x30)), project: text(d.subarray(0x30, 0x50)) };
}
