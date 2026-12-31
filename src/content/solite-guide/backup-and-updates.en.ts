// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/backup-and-updates/",
  "otherPath": "/fr/solite/guide/sauvegarde-et-mises-a-jour/",
  "meta": {
    "title": "Backup and updates | Sowel",
    "description": "Export the whole home in one encrypted file and restore it, let Solite check for updates every hour and install one, restart the dongle, or erase everything with the factory reset."
  },
  "datePublished": "2026-12-10",
  "title": "Backup and updates",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite has a backup file you make yourself, updates that come from the dongle itself, and a factory reset for the day you want to start again. All three are in the Administration menu."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Back up the home"
    },
    {
      "kind": "p",
      "runs": [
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
          "text": ". Under "
        },
        {
          "bold": "Export"
        },
        {
          "text": ", choose a password of 8 to 128 characters, type it twice and press "
        },
        {
          "bold": "Export"
        },
        {
          "text": ". It takes a few seconds. Your browser saves a file named like "
        },
        {
          "code": "solite-backup-<date>.slb"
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
          "text": "One encrypted file holds the whole of Solite: devices, rooms, equipments, recipes (with the recipes installed), settings, energy counters and the Zigbee network, which usually spares you from pairing every device again on a new dongle. The password you chose protects it."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "Keep the password",
      "runs": [
        {
          "text": "Without the password, the file cannot be restored, and nobody can recover it for you. Keep the file and the password away from the dongle, for example in a password manager."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Three things are not in the file: the curves of your equipments, the link with a Sowel (attach it again, see "
        },
        {
          "link": "Solite with Sowel",
          "href": withBase("/en/solite/guide/with-sowel/")
        },
        {
          "text": "), and the state and journals of the recipes, which start empty again."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Restore a backup"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Open "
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
            "text": ". Under "
          },
          {
            "bold": "Restore"
          },
          {
            "text": ", choose the "
          },
          {
            "code": ".slb"
          },
          {
            "text": " file and type the password it was made with."
          }
        ],
        [
          {
            "text": "Tick "
          },
          {
            "bold": "Also restore the Wi-Fi settings"
          },
          {
            "text": " if the dongle must take the Wi-Fi of the backup, and "
          },
          {
            "bold": "Also restore the accounts"
          },
          {
            "text": " if it must take its accounts and passwords. Left unticked, the dongle keeps its own."
          }
        ],
        [
          {
            "text": "Press "
          },
          {
            "bold": "Restore"
          },
          {
            "text": " and read the confirmation: the devices, rooms, equipments, recipes, settings and the Zigbee network are replaced by the file's."
          }
        ],
        [
          {
            "text": "Confirm. Solite restores, then restarts, and you log in again."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "When a restore is refused",
      "runs": [
        {
          "text": "A restore is accepted only within 10 minutes after the dongle was plugged in, as a way of checking that someone is at the dongle. Past that, Solite asks you to unplug it and plug it back in. It also waits while pairing is open (180 seconds after power-on): wait for it to end."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Updates"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite looks for a new version of itself and of its recipes by itself, every hour. You can turn that off or check right now on "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", "
        },
        {
          "bold": "Version"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "The version of Solite shows as a badge such as "
          },
          {
            "code": "v0.15.2"
          },
          {
            "text": ". Press the check button, or "
          },
          {
            "bold": "Check for updates"
          },
          {
            "text": ", to look now. It says « Up to date » when nothing is newer."
          }
        ],
        [
          {
            "text": "When a version is available, a red badge with its number appears, the top bar shows « 1 update available » and the menu shows a red dot."
          }
        ],
        [
          {
            "text": "The checkbox "
          },
          {
            "bold": "Check for new versions every hour (software and recipes)"
          },
          {
            "text": " turns the hourly check on or off."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Install an update"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Press the red badge with the new version, then read the confirmation. A link opens the release notes."
          }
        ],
        [
          {
            "text": "Press "
          },
          {
            "bold": "Update"
          },
          {
            "text": ". Solite downloads the new version, installs it and restarts, in about a minute."
          }
        ],
        [
          {
            "text": "A screen says « Update in progress » and reloads the page by itself. Log in again."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "If the new version does not start, Solite goes back to the one it ran before, by itself, and the badge shows the old version. The new version is checked against a signature before it is installed."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Under "
        },
        {
          "bold": "Advanced"
        },
        {
          "text": ", you can also install an update from a file ("
        },
        {
          "code": ".sup"
        },
        {
          "text": ") with "
        },
        {
          "bold": "Install from a file"
        },
        {
          "text": ", and change the address Solite reads releases from. Recipes are updated from "
        },
        {
          "bold": "Plugins"
        },
        {
          "text": ", with "
        },
        {
          "bold": "Update"
        },
        {
          "text": " on the recipe."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Back up before a big change",
      "runs": [
        {
          "text": "An update keeps your home. Still, export a backup before you update, and keep it until you are sure all is well. A rare release asks for the dongle to be moved once to a new memory layout over USB: its release notes say so, and the install page says how to do it without losing the home (see "
        },
        {
          "link": "Install and repair",
          "href": withBase("/en/solite/guide/install-and-repair/")
        },
        {
          "text": ")."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Restart"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "On the "
        },
        {
          "bold": "Version"
        },
        {
          "text": " page, the "
        },
        {
          "bold": "Restart"
        },
        {
          "text": " card has a button "
        },
        {
          "bold": "Restart"
        },
        {
          "text": ". Solite asks for confirmation, then restarts, back in about a minute. You log in again."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Factory reset"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "At the bottom of the "
        },
        {
          "bold": "Backup"
        },
        {
          "text": " page, the "
        },
        {
          "bold": "Factory reset"
        },
        {
          "text": " card erases the rooms, the devices, the equipments, the recipes, the settings, the curves and the password. Press "
        },
        {
          "bold": "Erase everything"
        },
        {
          "text": " and confirm. Solite shows its first-start screen again, and you create a new account."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The Zigbee network, the Wi-Fi settings and the pairing of the devices in the network are kept: each device is paired again when it announces itself. The link with a Sowel is erased. Like a restore, the reset is accepted only within 10 minutes after the dongle was plugged in."
        }
      ]
    }
  ]
};
