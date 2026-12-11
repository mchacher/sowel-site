// The shape of every string on the page. en.ts and fr.ts export a SiteCopy each;
// components receive one and hold no text of their own (spec 001, architecture).

export type IconName =
  | "thermometer"
  | "person-standing"
  | "app-window"
  | "lightbulb"
  | "zap"
  | "layers"
  | "droplets"
  | "wind"
  | "shield-check"
  | "server"
  | "user-x"
  | "cloud-off"
  | "eye-off"
  | "package-check"
  | "sprout"
  | "timer"
  | "sparkles"
  | "git-fork"
  | "book-open"
  | "messages-square"
  | "scroll-text"
  | "house"
  | "layout-grid"
  | "sliders-horizontal"
  | "chef-hat"
  | "sun-moon"
  | "terminal"
  | "radio"
  | "box"
  | "warehouse"
  | "rocket"
  | "code-xml"
  | "usb"
  | "wifi"
  | "link"
  | "hard-drive-download";

export interface Link {
  label: string;
  href: string;
}

export interface Img {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TreeNode {
  label: string;
  children?: TreeNode[];
}

export interface SiteCopy {
  lang: "en" | "fr";
  meta: { title: string; description: string };
  a11y: { skip: string; home: string; nav: string; sections: string; footer: string; copyDone: string };
  nav: {
    links: Link[];
    github: Link;
    /** The Docs menu of the header (spec 002): the articles of the registry, then the reading entries of the manual. */
    docs: {
      /** The visible label of the button, also its accessible name. */
      label: string;
      /** The accessible name of the panel's nav landmark. */
      menu: string;
      /** The heading of the articles group; the entries come from src/content/articles/index.ts. */
      articles: string;
      /** The last row of the articles group, always present: the link to the index page. */
      all: string;
      /** The heading of the tutorials group (spec 005); the entries come from src/content/tutorials/index.ts. */
      tutorials: string;
      /** The heading of the Solite group (spec 008); the entries come from src/content/solite-guide/index.ts. */
      solite: string;
      /** The first row of the Solite group: the guide's index page. */
      guideAll: string;
      /** The heading of the manual group. */
      manual: string;
      /** The manual's entries, on docs.sowel.org in the language of the page. */
      links: { icon: IconName; title: string; body: string; href: string }[];
    };
    switch: { label: string; aria: string; href: string; lang: "en" | "fr" };
    /** The Solite page (spec 006), linked from the header of every page. */
    solite: Link;
  };
  hero: {
    eyebrow: string;
    title: string;
    /** The words of the title that wear the accent colour; must appear in title. */
    titleAccent: string;
    lead: string;
    /** The two ways in, at the top of the page (spec 006): Sowel on a server, Solite in a dongle. */
    choices: {
      label: string;
      items: { kind: "server" | "dongle"; title: string; body: string; link: Link }[];
    };
    /** The Docker install, shown by the Install section. */
    install: { label: string; command: string; copy: string; copied: string; note: string };
    ctas: { primary: Link; secondary: Link };
    film: { src: string; poster: string; label: string; play: string; duration: string; fallback: string; fallbackLink: string };
  };
  home: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    /** One line under the lead: the article on the knowledge of the home, the first step of the reading path. */
    article: Link;
    topology: { title: string; body: string; tree: TreeNode };
    equipment: {
      title: string;
      quote: string;
      body: string;
      devicesLabel: string;
      devices: string[];
      equipmentLabel: string;
      equipment: string;
      icon: IconName;
      room: string;
    };
    types: { title: string; body: string; count: string; list: string[]; more: string };
    window: { title: string; image: Img; imageSmall: Img; caption: string };
  };
  rooms: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    items: { icon: IconName; title: string; body: string }[];
    stripSmall: Img;
    stripCaption: string;
    activity: { caption: string; image: Img };
  };
  dashboard: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    items: { icon: IconName; title: string; body: string }[];
    phone: Img;
  };
  recipes: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    placedOn: string;
    asks: string;
    running: string;
    cards: { icon: IconName; title: string; body: string; room: string; settings: string[]; running?: boolean }[];
    ai: { tag: string; title: string; body: string; steps: string[] };
    /** One line under the lead: the article on comfort and recipes (spec 003). */
    article: Link;
  };
  privacy: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    items: { icon: IconName; title: string; body: string }[];
  };
  install: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    steps: { title: string; body: string }[];
    manual: Link;
  };
  energy: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    /** One line under the lead: the article on the arbiter (spec 002). */
    article: Link;
    flow: { title: string; body: string; image: Img };
    bilan: { title: string; body: string; image: Img; savings: Img };
    arbiter: { title: string; body: string; image: Img };
  };
  modes: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    items: { icon: IconName; title: string; body: string }[];
    image: Img;
  };
  community: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    links: { icon: IconName; title: string; body: string; href: string }[];
  };
  /** Three ways to use Sowel (spec 006): right after the hero. */
  ways: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    cards: WayCard[];
    /** The one line under the cards: what the two forms share. */
    thread: string;
  };
  /** The Solite page (spec 006): /{lang}/solite/. */
  solite: SolitePage;
  /** The installer page (spec 007). */
  soliteInstaller: SoliteInstallerPage;
  footer: { tagline: string; licence: string; privacy: string; links: Link[] };
  /** The interface around a tutorial (spec 005), where it differs from an article's. */
  tutorialPage: {
    eyebrow: string;
    breadcrumb: string;
    toc: string;
    /** The callout tags, by tone. */
    callout: { tip: string; warn: string; note: string };
    /** The copy button of a command or file, and its state once copied. */
    copy: string;
    copied: string;
  };
  /** The interface around a page of the Solite guide (spec 008), where it differs from a tutorial's. */
  guidePage: { eyebrow: string; breadcrumb: string; toc: string };
  /** The index page of the Solite guide (spec 008). */
  guideIndex: {
    meta: { title: string; description: string };
    eyebrow: string;
    title: string;
    lead: string;
    /** The card of the quick start, set apart: its tag, its duration phrase and its call. */
    quick: { tag: string; duration: string; cta: string };
    /** The heading of the other pages. */
    others: string;
    /** The call at the foot of each entry. */
    read: string;
  };
  /** The interface around an article (spec 002): its words stay in src/content/articles/. */
  articlePage: {
    /** The small tag above the title. */
    eyebrow: string;
    /** The breadcrumb: its landmark name, the home link, the link to the index; the article's title ends it. */
    breadcrumb: { label: string; home: string; articles: string };
    /** The table of contents: its title and landmark name. */
    toc: string;
    /** The reading time; {n} is replaced by the minutes, computed at build time. */
    readingTime: string;
    /** The accessible name of a heading's anchor link; {h} is replaced by the heading. */
    anchor: string;
    /** An article's place on the reading path, in the byline; {n} and {total} are replaced. It links to the path. */
    step: string;
    /** The heading of the card that ends an article of the path and leads to the next one. */
    next: string;
  };
  /** The index page of the articles (spec 002): /{lang}/articles/. */
  articlesPage: {
    meta: { title: string; description: string };
    /** The compact tag above the title: the number of articles; {n} is replaced by it. */
    count: { one: string; other: string };
    title: string;
    lead: string;
    /** The block that opens the page: the reading path, in its order. */
    start: { title: string; lead: string };
    /** The call at the foot of each entry. */
    read: string;
  };
}

/** One of the three ways (spec 006): a server, a dongle, or the two linked. */
export interface WayCard {
  kind: "server" | "dongle" | "both";
  title: string;
  who: string;
  facts: string[];
  link: Link;
  /** The accessible name of the drawing. */
  drawing: string;
}

/** The words of the installer page (spec 007): /{lang}/solite/install/ and /fr/solite/installer/. `{x}` marks a value the page fills in. */
export interface SoliteInstallerPage {
  meta: { title: string; description: string };
  head: { title: string; lead: string };
  /** The pinned release, as a table of facts at the top of the page; the image size is formatted with `found.flashMb`. */
  facts: { release: string; sha256: string; image: string };
  needs: { title: string; items: string[] };
  /** The state chip of each step. */
  status: { waiting: string; ready: string; running: string; done: string; failed: string };
  /** R1: a browser without Web Serial, and a page without script. */
  noSerial: { title: string; body: string; link: Link };
  release: { checking: string; ok: string; failed: string; fetchFailed: string };
  connect: { title: string; lead: string; button: string; busy: string; hint: string; failed: string; lost: string };
  found: {
    title: string;
    labels: { chip: string; revision: string; mac: string; flash: string; secureBoot: string; flashEncryption: string; firmware: string; slot: string; verdict: string };
    /** The value of a flag row (secure boot, flash encryption) and of a missing slot. */
    flags: { on: string; off: string; none: string };
    flashMb: string;
    firmware: { solite: string; other: string; empty: string };
    fit: string;
    unfit: string;
    /** R19: releases the dongle and restarts it into its firmware. */
    release: { button: string; done: string };
    reasons: { notEsp32: string; oldRevision: string; flashSize: string; secureBoot: string; flashEncryption: string };
  };
  copy: { title: string; lead: string; button: string; done: string; kept: string; notSaved: string; saveFailed: string; noPicker: string; savedTick: string };
  /** R17: the closed block that holds esptool's log. */
  details: { summary: string };
  act: {
    title: string;
    install: { title: string; body: string; button: string };
    repair: { title: string; body: string; copyTick: string; noPicker: string; button: string };
    reinstall: { title: string; body: string; confirm: string; button: string };
    restore: { title: string; body: string; file: string; otherDongle: string; button: string };
  };
  /** Why an action is off, and the way when there is one. */
  refusals: {
    unfit: string;
    noImage: string;
    needsCopy: string;
    needsConfirmation: string;
    isSolite: string;
    notSolite: string;
    tableDiffers: string;
    imageOverStorage: string;
    badSize: string;
    uniform: string;
    otherDongle: string;
  };
  progress: { identify: string; read: string; verify: string; erase: string; write: string; check: string; reset: string; percent: string; bytes: string };
  done: {
    install: { title: string; body: string };
    repair: { title: string; body: string };
    reinstall: { title: string; body: string };
    restore: { title: string; body: string };
    next: Link;
    failed: string;
    again: string;
    stalled: string;
    errorMd5: string;
    errorNoData: string;
  };
  /** Every sentence a screen reader hears when the page changes state. */
  live: { connected: string; copyDone: string };
}

/** The words of the Solite page (spec 006). */
export interface SolitePage {
  meta: { title: string; description: string };
  head: {
    title: string;
    titleAccent: string;
    lead: string;
    dongle: { name: string; price: string; source: string };
    /** What a dongle and Zigbee are, for a visitor who has never heard of them, with Sonoff's product photo (spec 006). */
    explain: { text: string; image: Img; credit: string };
    /** The quick start of the guide (spec 008) and the browser installer (spec 007), the head's two buttons. */
    quickStart: Link;
    install: Link;
    /** The second use, for a visitor who has Sowel: an annex or a garage, linked to the « with Sowel » section. */
    sowel: { text: string; link: Link };
  };
  does: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    items: { icon: IconName; title: string; body: string }[];
  };
  doesNot: { title: string; items: string[]; link: Link };
  withSowel: {
    id: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    items: string[];
    image: Img;
    windowTitle: string;
    manual: Link;
  };
  install: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    steps: { title: string; body: string }[];
    primary: Link;
    secondary: Link;
    note: string;
  };
  privacy: { title: string; body: string };
  /** The guide (spec 008): a closing block that leads to its index. */
  guide: { title: string; body: string; link: Link };
}
