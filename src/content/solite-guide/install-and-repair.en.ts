// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/install-and-repair/",
  "otherPath": "/fr/solite/guide/installer-et-reparer/",
  "meta": {
    "title": "Install and repair Solite | Sowel",
    "description": "Install Solite on a Sonoff Dongle Max from your browser, keep a copy of the dongle first, repair a box that no longer answers without losing the home, or put a copy back."
  },
  "datePublished": "2026-12-10",
  "title": "Install and repair Solite",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "The "
        },
        {
          "link": "install page",
          "href": withBase("/en/solite/install/")
        },
        {
          "text": " puts Solite on a Sonoff Dongle Max from your browser, over USB, and repairs a dongle that no longer answers. It keeps a copy of what is on the dongle before it writes anything. You type no command."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "What you need"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "A computer with Chrome, Edge or Opera."
          },
          {
            "text": " Firefox, Safari and phones cannot talk to the dongle this way."
          }
        ],
        [
          {
            "bold": "A USB cable that carries data"
          },
          {
            "text": ", and the dongle."
          }
        ],
        [
          {
            "bold": "A few minutes"
          },
          {
            "text": ", and nothing else running on the dongle: do not unplug it while the page writes."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Connect the dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Plug the dongle into your computer, open the install page and press the button that connects it. Your browser asks which device to use: pick the dongle. The page then connects by itself."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "If the dongle does not answer",
      "runs": [
        {
          "text": "The dongle usually enters its download mode on its own. If the page cannot reach it, unplug the cable, hold the button of the dongle, and plug the cable back in while you hold it."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "What the page tells you"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Once connected, the page shows what the dongle is: its chip and the revision of the chip, its MAC address (its serial number on a network), the size of its flash memory, and what it runs now. It says whether the dongle is fit for Solite. What it runs is one of three things: Solite and its version, another firmware, or nothing at all (empty)."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The page refuses to write, and says why, when the dongle is not one Solite can run on:"
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Reason",
        "What it means"
      ],
      "rows": [
        [
          [
            {
              "text": "The chip is not an ESP32"
            }
          ],
          [
            {
              "text": "This is not a Sonoff Dongle Max."
            }
          ]
        ],
        [
          [
            {
              "text": "The chip revision is below 3"
            }
          ],
          [
            {
              "text": "An older chip, which Solite does not run on."
            }
          ]
        ],
        [
          [
            {
              "text": "The flash is not 16 MB"
            }
          ],
          [
            {
              "text": "The memory is not the Dongle Max's."
            }
          ]
        ],
        [
          [
            {
              "text": "Secure boot is on"
            }
          ],
          [
            {
              "text": "The dongle only starts signed firmware. The page never changes this."
            }
          ]
        ],
        [
          [
            {
              "text": "Flash encryption is on"
            }
          ],
          [
            {
              "text": "The dongle's memory is encrypted. The page never changes this."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Keep a copy of the dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The copy is a file of the whole memory of the dongle, 16 MB. The page reads it, checks the read against the dongle's own checksum, and offers the file for download under a name such as "
        },
        {
          "code": "dongle-<MAC>-<date>.bin"
        },
        {
          "text": ". Save it: it is your way back to what the dongle ran before, its original firmware included."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The page keeps the copy in memory for this visit only. Closing the tab forgets it, so save the file first."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Install Solite"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "This is for a dongle that does not run Solite yet. The page needs a copy taken first. If the dongle is empty or runs another firmware, you can instead tick the box « I do not need a way back to this firmware »."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Then the page erases the whole memory of the dongle, writes the current release of Solite, checks what it wrote and restarts the dongle. Before writing, it checks in your browser that the release file is the expected one. A progress bar shows the step and the percentage. Do not close the tab and do not unplug the dongle."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Solite replaces the original firmware",
      "runs": [
        {
          "text": "The original firmware of the dongle is gone once Solite is written. The copy is the only way to get it back, with « Put a copy back » below."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "When it is done, the page says what comes next: the dongle opens its Wi-Fi hotspot, or uses a network cable. Carry on with "
        },
        {
          "link": "step 2 of the quick start",
          "href": withBase("/en/solite/guide/quick-start/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Repair, keeping the home"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Use this on a dongle that runs Solite but does not answer on your network any more. The page writes the release again and keeps your home: rooms, devices, recipes, accounts, Wi-Fi settings and the Zigbee network. It restarts the dongle when it is done."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The page proposes a copy first, ticked by default. You may untick it, but a copy costs a minute and gives you a way back."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "When the repair is refused"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The repair is allowed only when the dongle's memory is laid out like the release's. A box installed before Solite moved to its 5 MB slots has an older layout, and the page refuses to keep its home. It then says the way:"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "If the box still answers, open its pages and export a backup: "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", "
          },
          {
            "bold": "Backup"
          },
          {
            "text": ", "
          },
          {
            "bold": "Export"
          },
          {
            "text": " (see "
          },
          {
            "link": "Backup and updates",
            "href": withBase("/en/solite/guide/backup-and-updates/")
          },
          {
            "text": ")."
          }
        ],
        [
          {
            "text": "Take the copy of the dongle on the install page."
          }
        ],
        [
          {
            "text": "Install Solite on the install page."
          }
        ],
        [
          {
            "text": "In the new box, create the account, then restore your backup on the Backup page."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Reinstall, erasing the home"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "On a dongle that runs Solite, this erases the whole memory and installs the release as on a new dongle. The page offers it only behind a copy and a confirmation that names what is lost: the rooms, the devices, the recipes, the accounts and the Zigbee network. Every device has to be paired again."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Put a copy back"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "To go back to a state you saved, choose a copy file. It must be exactly 16 MB (16,777,216 bytes): the page refuses anything else. The name of the file carries the MAC address of the dongle it came from. If it is not the dongle you connected, the page says so and asks you to confirm. It then writes the whole memory, checks it and restarts the dongle."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The terminal way"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "If you cannot use Chrome, Edge or Opera, a dongle that never ran Solite can be flashed from a terminal. Download "
        },
        {
          "code": "solite-<version>-flash.bin"
        },
        {
          "text": " and "
        },
        {
          "code": "SHA256SUMS"
        },
        {
          "text": " from the "
        },
        {
          "link": "releases page of Solite",
          "href": "https://github.com/mchacher/solite/releases"
        },
        {
          "text": ", check the file against "
        },
        {
          "code": "SHA256SUMS"
        },
        {
          "text": ", erase the dongle's memory with "
        },
        {
          "code": "esptool"
        },
        {
          "text": " ("
        },
        {
          "code": "erase_flash"
        },
        {
          "text": "), then write the image at address "
        },
        {
          "code": "0x0"
        },
        {
          "text": " ("
        },
        {
          "code": "write_flash 0x0 solite-<version>-flash.bin"
        },
        {
          "text": "). The exact commands are in the "
        },
        {
          "link": "README of Solite",
          "href": "https://github.com/mchacher/solite#install-from-a-release"
        },
        {
          "text": ", under « Install from a release »."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "Never on a box that already runs Solite",
      "runs": [
        {
          "text": "Writing the image this way without the repair's care would lose the home. A box that already runs Solite and still answers is updated from its own pages, see "
        },
        {
          "link": "Backup and updates",
          "href": withBase("/en/solite/guide/backup-and-updates/")
        },
        {
          "text": "."
        }
      ]
    }
  ]
};
