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
            "text": "A computer with Chrome, Edge or Opera."
          },
          {
            "text": " Firefox, Safari and phones cannot talk to the dongle this way."
          }
        ],
        [
          {
            "text": "A USB cable that carries data"
          },
          {
            "text": ", and the dongle."
          }
        ],
        [
          {
            "text": "A few minutes"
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
          "text": "Plug the dongle into your computer, open the install page and press « Connect the dongle ». Your browser shows a list: choose the dongle in it. The page does not connect before you choose."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "If the dongle does not answer",
      "runs": [
        {
          "text": "If there is no dongle in the list, or the page says « The dongle did not answer. », unplug it, hold its button, plug the cable back in, release the button and try again."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/guide/installer.webp"),
        "alt": "The install page before the dongle is connected: the list of what you need, then step 1, Connect the dongle, with its button.",
        "width": 1280,
        "height": 1070
      },
      "caption": "The install page at the start: press « Connect the dongle »."
    },
    {
      "kind": "h2",
      "text": "Check the dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Once connected, the page shows a step « What is plugged in », with nine lines: Chip, Revision, MAC address (the dongle's serial number on a network), Flash (the size of its memory), Secure boot and Flash encryption (both must be off), Runs, Slot (the firmware slot it starts from, ota_0 or ota_1) and Verdict. « Runs » says one of three things: « Solite » and its version, « Another firmware », or « Empty ». The last line says « This dongle is fit for Solite. » or that it is not."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "When the dongle is not fit, the page says « This dongle is not fit for Solite, so nothing is written to it: » followed by the reasons, which are these:"
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Reason",
        "Meaning"
      ],
      "rows": [
        [
          [
            {
              "text": "It is not an ESP32"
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
              "text": "Its chip revision is older than 3"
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
              "text": "Its flash is not 16 MB"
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
      "text": "Keep a copy"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The next step is « Keep a copy ». A copy is the whole 16 MB of the dongle in one file. Press « Save a copy (16 MB) »: your browser opens a save dialog with a name such as "
        },
        {
          "code": "dongle-<MAC>-<date>-<time>.bin"
        },
        {
          "text": ". Choose where to put the file, then the page reads the memory, checks the read against the dongle's own checksum, writes the file and says « Copy saved as ... ». It is your way back to what the dongle ran before, its original firmware included. Keep the file private: it may hold your Wi-Fi password and your accounts."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The copy counts only once the file is saved on your disk: if you cancel the dialog, nothing is counted and you can press the button again. It counts for this connection only, and stops counting after the next write to the dongle or when you connect again."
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
          "text": "In the step « What to do », the panel « Install Solite » is for a dongle that does not run Solite yet. Its button stays off until you have saved a copy of the dongle as it is now. There is no box to skip it: a dongle that looks empty may be a Solite dongle whose write was cut off, with its home still inside."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Press « Install Solite ». The page erases the whole flash and writes the current release of Solite, then checks what it wrote and restarts the dongle. Above the steps, the page says « The image of Solite ... is checked. » once it has checked in your browser that the release file is the expected one; without that line, every write is off. A progress bar shows the step (« Erasing the flash », « Writing », « Checking », « Restarting the dongle ») and the percentage. Do not close the tab and do not unplug the dongle."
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
          "text": "When it is done, the page says « Solite ... is on the dongle ». Unplug the dongle and plug it where it will live: it opens its own Wi-Fi hotspot, or takes a network cable. Carry on with "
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
      "kind": "p",
      "runs": [
        {
          "text": "If you only connected the dongle to look at it, press « Disconnect and restart the dongle » in the step « What is plugged in »: the page then restarts the dongle into Solite, and you can unplug it. Closing the page or losing the connection does the same."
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
          "text": "On a dongle that runs Solite, the page offers « Repair, keeping the home », for a dongle that does not answer on your network any more. Press « Repair »: the page writes the release again and keeps your rooms, devices, recipes, accounts, Wi-Fi and Zigbee network. It restarts the dongle, and says « Solite ... is written again »: its pages are back within a minute."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The box « Save a copy first » is ticked by default: the page then opens the save dialog and saves a copy before it writes. You may untick it, because a repair keeps the home, but a copy costs a minute and gives you a way back."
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
          "text": "The repair is allowed only when the dongle's memory is laid out like the release's. A box installed before Solite moved to its 5 MB slots has an older layout, and the page says « This dongle's layout is older than this release's, so its home cannot be kept here. » It then gives the way:"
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
            "text": "Save a copy on the install page."
          }
        ],
        [
          {
            "text": "Press « Reinstall » on the install page."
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
          "text": "On a dongle that runs Solite, the panel « Reinstall, erasing the home » erases the whole flash, the home included, and installs the release as on a new dongle. Its button « Reinstall » stays off until a copy is saved and you have ticked « I understand this erases the rooms, devices, recipes, accounts and the Zigbee network ». Every device has to be paired again."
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
          "text": "To go back to a state you saved, use the panel « Put a copy back », which is always there. It also needs a copy of the dongle as it is now, saved first through the save dialog, because it overwrites everything. That copy is not the one you put back: the file name carries the time, so it does not replace your good copy. In « Copy file », choose the copy to put back, then press « Put the copy back ». The file must be exactly 16 MB (16,777,216 bytes): the page says « This file is not a copy of 16 MB. » for any other size. The name of the file carries the MAC address of the dongle it came from. If it is another dongle's, the page asks you to tick « This copy is named after another dongle (...). I want to write it to this one. » It then writes the whole flash, checks it and restarts the dongle."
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
