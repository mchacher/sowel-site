// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/everyday/",
  "otherPath": "/fr/solite/guide/au-quotidien/",
  "meta": {
    "title": "Solite day to day | Sowel",
    "description": "The dashboard, the accounts of your household, the language and the theme, the home's name and location, and how to read the Resources page, including how fresh the radio is."
  },
  "datePublished": "2026-12-10",
  "title": "Solite day to day",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Once your devices and recipes are in, Solite mostly looks after itself. This page covers the dashboard, the accounts, the language, the home's settings and the page that shows whether the dongle is in good shape."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The dashboard"
    },
    {
      "kind": "p",
      "runs": [
        {
          "bold": "Dashboard"
        },
        {
          "text": " (named "
        },
        {
          "bold": "Accueil"
        },
        {
          "text": " in French) is the first entry of the menu. It is a grid of tiles, two columns on a phone and up to four on a large screen. A tile is an equipment or a whole room, and it works from the tile: a light turns on or off with a tap, a shutter opens, stops and closes, a thermostat has its setpoint, a sensor shows its values. A recipe that drives an equipment shows its mode on the tile."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "An administrator arranges it: press "
        },
        {
          "bold": "Edit"
        },
        {
          "text": ", drag the tiles to reorder them, rename one, change its icon, or remove it. "
        },
        {
          "bold": "Add a widget"
        },
        {
          "text": " adds an equipment or a room. Press "
        },
        {
          "bold": "Done"
        },
        {
          "text": " when you finish. A title opens the equipment's page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Accounts"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The first account is the administrator. "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", "
        },
        {
          "bold": "Users"
        },
        {
          "text": " makes more: a user name, a display name, a password of at least 8 characters and a role. Solite holds up to eight accounts in all."
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Role",
        "Permissions"
      ],
      "rows": [
        [
          [
            {
              "bold": "Administrator"
            }
          ],
          [
            {
              "text": "Everything: devices, rooms, equipments, recipes, modes, accounts, backup, updates."
            }
          ]
        ],
        [
          [
            {
              "bold": "Standard"
            }
          ],
          [
            {
              "text": "Uses the home: controls lights and shutters, turns modes on and off, uses recipe actions, changes their own language and password. Cannot change how the home is built."
            }
          ]
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "A forgotten password",
      "runs": [
        {
          "text": "An administrator deletes the account and makes it again. The first account cannot be deleted: keep its password safe."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Language and theme"
    },
    {
      "kind": "p",
      "runs": [
        {
          "bold": "My account"
        },
        {
          "text": " has two tabs. "
        },
        {
          "bold": "Profile"
        },
        {
          "text": " holds your display name and your preferences: the language, English or Français, and the theme, Light, System or Dark. The language follows your account, on every browser. "
        },
        {
          "bold": "Security"
        },
        {
          "text": " changes your password."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The home's name and location"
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
          "bold": "Property"
        },
        {
          "text": " (named "
        },
        {
          "bold": "Logement"
        },
        {
          "text": " in French) holds the name of the home, its latitude and longitude, offsets for sunrise and sunset, and the time zone. With a location set, Solite knows the sunrise and sunset, which the recipes use, and shows them in the top bar. Without one, the top bar says « Set the location »."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "How the dongle is connected"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite uses one network link at a time. If a cable is plugged in when it starts, it uses Ethernet. Otherwise it uses Wi-Fi. It decides once, at start. If the cable is unplugged for 60 seconds in a row and Wi-Fi settings are stored, Solite restarts by itself onto Wi-Fi. A dongle that has never been given a Wi-Fi network stays on its cable, even when the router starts after it. To change the Wi-Fi network, see "
        },
        {
          "link": "Troubleshooting",
          "href": withBase("/en/solite/guide/troubleshooting/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Resources: the dongle's health"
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
          "bold": "Resources"
        },
        {
          "text": " ("
        },
        {
          "bold": "Ressources"
        },
        {
          "text": ") shows whether the dongle is healthy. A badge at the top reads: "
        },
        {
          "bold": "All good"
        },
        {
          "text": ", "
        },
        {
          "bold": "Watch"
        },
        {
          "text": " or "
        },
        {
          "bold": "Critical"
        },
        {
          "text": ". Under it you find:"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "The network line"
          },
          {
            "text": ": « Network: Ethernet, 100 Mbit/s » or « Network: Wi-Fi »."
          }
        ],
        [
          {
            "text": "The Zigbee line"
          },
          {
            "text": ", which tells how fresh the radio is: « Zigbee: last message 12 s ago, 85 in the last hour ». It reads « no message since the start » when nothing has been heard yet, and « no device paired » on a dongle with no device. It turns orange when the radio has gone silent although devices are paired."
          }
        ],
        [
          {
            "text": "Four lines over 24 hours or 30 days"
          },
          {
            "text": " (the switch is at the right): fast memory, memory, responsiveness and the Wi-Fi signal. Each shows its worst value of the period. Press "
          },
          {
            "bold": "Daily details"
          },
          {
            "text": " for a table, day by day."
          }
        ],
        [
          {
            "text": "Two bars"
          },
          {
            "text": ": "
          },
          {
            "bold": "Recipes"
          },
          {
            "text": ", the room left for recipes, and "
          },
          {
            "bold": "Storage"
          },
          {
            "text": ", the room left for your home's data. They are green below 70 %, orange up to 85 %, red above."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "A "
        },
        {
          "bold": "Health"
        },
        {
          "text": " card below shows how Solite runs: its mode, why it last started, the last incident and the restarts in the last hour and the last day. A dongle that restarts too often is put in safe mode: "
        },
        {
          "link": "Troubleshooting",
          "href": withBase("/en/solite/guide/troubleshooting/")
        },
        {
          "text": " says what that means."
        }
      ]
    }
  ]
};
