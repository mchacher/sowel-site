// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/quick-start/",
  "otherPath": "/fr/solite/guide/demarrage-rapide/",
  "meta": {
    "title": "Solite quick start | Sowel",
    "description": "From a Sonoff Dongle Max in its box to a first automation that runs on its own, in about twenty minutes, with no command to type."
  },
  "datePublished": "2026-12-10",
  "title": "Solite quick start",
  "byline": "Marc Chachereau, creator of Sowel.",
  "duration": "about 20 minutes",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "This page takes you from a Sonoff Dongle Max in its box to a first automation that runs on its own: a light that comes on when someone walks in. Allow about 20 minutes. You click, you do not type commands."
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
            "text": "A Sonoff Dongle Max"
          },
          {
            "text": ", about 43 $ (Sonoff store price, December 2026). It is a small box you plug into a USB charger or a network cable, with the Zigbee radio and the small computer Solite runs on inside."
          }
        ],
        [
          {
            "text": "A computer with Chrome, Edge or Opera"
          },
          {
            "text": ", and a USB cable that carries data (some charging cables do not)."
          }
        ],
        [
          {
            "text": "A way onto your network"
          },
          {
            "text": ": your home Wi-Fi (the 2.4 GHz band), or a network cable from your router."
          }
        ],
        [
          {
            "text": "A phone or a computer on that network"
          },
          {
            "text": ", to open Solite once it is installed."
          }
        ],
        [
          {
            "text": "A first Zigbee device or two"
          },
          {
            "text": ". A motion sensor and a lamp on a relay make a good start. Solite works out of the box with 18 devices, listed in "
          },
          {
            "link": "Devices and rooms",
            "href": withBase("/en/solite/guide/devices-and-rooms/")
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Written for Solite 0.15.2",
      "runs": [
        {
          "text": "The screens and the names of the buttons below are those of release 0.15.2, in English and in French. The first time you add a recipe, the dongle downloads it from the recipe catalogue, so your network must reach the internet at that moment."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 1. Install Solite from your browser"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Plug the dongle into your computer and open the "
        },
        {
          "link": "install page",
          "href": withBase("/en/solite/install/")
        },
        {
          "text": " in Chrome, Edge or Opera. Press « Connect the dongle » and choose the dongle in the list. The page shows what is plugged in. Press « Save a copy (16 MB) » and choose where to put the file: you always need this copy before « Install Solite ». Then press « Install Solite ». It takes about five minutes. Each step is explained in "
        },
        {
          "link": "Install and repair",
          "href": withBase("/en/solite/guide/install-and-repair/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Firefox and Safari cannot do this",
      "runs": [
        {
          "text": "The install page talks to the dongle through the browser's USB serial access, which only Chrome, Edge and Opera offer on a computer. Without one of them, the terminal way is described in "
        },
        {
          "link": "Install and repair",
          "href": withBase("/en/solite/guide/install-and-repair/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 2. Put the dongle where it will live"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Unplug the dongle from your computer and plug it where it will work, in a USB port or a USB charger. Solite starts by itself. What happens next depends on how you connect it:"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "With a network cable"
          },
          {
            "text": " plugged into your router before the power goes on, Solite uses the cable. Go to step 4."
          }
        ],
        [
          {
            "bold": "Without a cable"
          },
          {
            "text": ", Solite uses Wi-Fi, and you give it your network in step 3."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "You have 10 minutes",
      "runs": [
        {
          "text": "Solite lets you give it a network and create its account only in the 10 minutes after the power goes on. If you run out of time, unplug the dongle, plug it back in, and carry on."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 3. Give it your Wi-Fi (skip this with a cable)"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "On your phone, open the Wi-Fi list and join the open network named "
          },
          {
            "code": "Solite-"
          },
          {
            "text": " followed by six letters or digits, for example "
          },
          {
            "code": "Solite-ab12cd"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "A page called « Connect your Solite to Wi-Fi » opens by itself. If it does not, open "
          },
          {
            "code": "http://172.31.255.1/wifi.html"
          },
          {
            "text": " in your phone's browser."
          }
        ],
        [
          {
            "text": "Pick your home network in the list. Only 2.4 GHz networks are shown. Type its password and press "
          },
          {
            "bold": "Connect"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "When the page says it is connected, put your phone back on your home Wi-Fi, then press "
          },
          {
            "bold": "Open Solite"
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "The hotspot is open",
      "runs": [
        {
          "text": "This hotspot has no password, so do this step at home. It closes by itself two minutes after Solite has joined your network, or after 10 minutes."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 4. Open Solite and create your account"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "On a phone or a computer on your home network, open "
        },
        {
          "code": "http://solite.local"
        },
        {
          "text": ". If the page you just used showed another address or a name such as "
        },
        {
          "code": "solite-ab12cd"
        },
        {
          "text": ", use that one."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite asks you to create the first administrator account: a user name, a display name and a password of at least 8 characters, typed twice. There is no default password. Press "
        },
        {
          "bold": "Create account"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "If the page does not open",
      "runs": [
        {
          "text": "Look for a device named "
        },
        {
          "code": "solite-"
        },
        {
          "text": " followed by six characters in the list of devices of your router, and open its address. If Solite answers « Unplug Solite and plug it back in, then try again within 10 minutes », the 10 minutes are over: do exactly that."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 5. Create your first room"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite calls a room a zone. Open "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", then "
        },
        {
          "bold": "Home Topology"
        },
        {
          "text": ", press "
        },
        {
          "bold": "Add zone"
        },
        {
          "text": " and name it after the place of your first devices, for example Garage."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 6. Allow pairing"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Open "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", then "
        },
        {
          "bold": "Devices"
        },
        {
          "text": ", and press "
        },
        {
          "bold": "Allow pairing"
        },
        {
          "text": ". Pairing stays open for 180 seconds, with a countdown and a "
        },
        {
          "bold": "Stop"
        },
        {
          "text": " button. Now put your device in pairing mode: for most devices, hold its button for a few seconds until its light blinks. Your device's manual says how."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/guide/pairing.webp"),
        "alt": "The Devices page with pairing allowed: three devices found, each marked New with a Set up button.",
        "width": 1200,
        "height": 760
      },
      "caption": "Pairing is open: each device that joins appears with the mark New and a Set up button."
    },
    {
      "kind": "h2",
      "text": "Step 7. Set up each device"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Press "
        },
        {
          "bold": "Set up"
        },
        {
          "text": " on a device that has just appeared. Solite reads it and proposes an equipment: the sort of thing it is (a light, a sensor, a plug...), with its data already connected. A relay or a plug is proposed as « Plug or relay »: if it drives your lamp, pick « Light (On/Off) » in the Type list, or the light recipes of step 8 will not see it. Check the name, pick the room you made, and press "
        },
        {
          "bold": "Create the equipment"
        },
        {
          "text": ". Do the same for your second device."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Step 8. Accept a recipe"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "A recipe is a ready-made automation. Once the equipment is created, the same window lists the automations that fit the room, and a button "
        },
        {
          "bold": "Add"
        },
        {
          "text": " next to each one. With a motion sensor and a light in the room, a recipe such as Motion Light can be listed. Press "
        },
        {
          "bold": "Add"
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
          "text": "You can also add a recipe by hand. Open the room in the menu on the left, find the "
        },
        {
          "bold": "Recipes"
        },
        {
          "text": " block in the "
        },
        {
          "bold": "Behaviors"
        },
        {
          "text": " panel and press "
        },
        {
          "bold": "+"
        },
        {
          "text": ". Pick Motion Light, tick your light, keep the timeout of 10 minutes and press "
        },
        {
          "bold": "Create"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/guide/recipe-form.webp"),
        "alt": "The Motion Light recipe form: the garage light ticked, a timeout of 10 minutes, and a Create button.",
        "width": 1200,
        "height": 760
      },
      "caption": "Motion Light asks for the lights to drive and the delay without motion before they go off."
    },
    {
      "kind": "h2",
      "text": "Step 9. Check that it runs"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The recipe now shows in the room with a switch that is on. Walk in front of the sensor: the light comes on. Leave: it goes off after the delay, 10 minutes unless you changed it. Press the name of the recipe to read its journal, a line for each thing it did."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/guide/room.webp"),
        "alt": "The Garage room: a light and a motion sensor, and the Motion Light recipe running with its switch on.",
        "width": 1200,
        "height": 760
      },
      "caption": "The room shows its equipments on the left and its running recipes on the right."
    },
    {
      "kind": "h2",
      "text": "Step 10. Save a backup"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Open "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", then "
        },
        {
          "bold": "Backup"
        },
        {
          "text": ". Choose a password of 8 to 128 characters, type it twice and press "
        },
        {
          "bold": "Export"
        },
        {
          "text": ". The file ends in "
        },
        {
          "code": ".slb"
        },
        {
          "text": ". Keep it, and the password, away from the dongle: without the password the file cannot be restored. "
        },
        {
          "link": "Backup and updates",
          "href": withBase("/en/solite/guide/backup-and-updates/")
        },
        {
          "text": " tells what the file holds and how to put it back."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Where to go next"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "More devices, more rooms, and the devices that work out of the box: "
          },
          {
            "link": "Devices and rooms",
            "href": withBase("/en/solite/guide/devices-and-rooms/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "The eight recipes and the modes: "
          },
          {
            "link": "Recipes and modes",
            "href": withBase("/en/solite/guide/recipes-and-modes/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Already have a Sowel? "
          },
          {
            "link": "Solite with Sowel",
            "href": withBase("/en/solite/guide/with-sowel/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Something does not work: "
          },
          {
            "link": "Troubleshooting",
            "href": withBase("/en/solite/guide/troubleshooting/")
          },
          {
            "text": "."
          }
        ]
      ]
    }
  ]
};
