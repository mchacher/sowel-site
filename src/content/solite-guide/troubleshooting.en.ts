// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/troubleshooting/",
  "otherPath": "/fr/solite/guide/en-cas-de-souci/",
  "meta": {
    "title": "Troubleshooting Solite | Sowel",
    "description": "What to do when the dongle does not answer, when the Wi-Fi is lost, when a device stays silent, when a recipe does nothing, what the safe mode means, and when to use the installer's repair."
  },
  "datePublished": "2026-12-10",
  "title": "Troubleshooting",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Most problems with Solite come down to the network, to the 10 minutes after power-on, or to a device that went quiet. This page goes from the most common to the rarest, and ends with the repair of the install page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The dongle does not answer"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Check that it is powered, in a USB port or a USB charger that works, and give it a minute after it is plugged in."
          }
        ],
        [
          {
            "text": "Check that your phone or computer is on the same network. A guest network often cannot reach the other devices of the house."
          }
        ],
        [
          {
            "text": "Try "
          },
          {
            "code": "http://solite.local"
          },
          {
            "text": ". If it fails, try the name "
          },
          {
            "code": "solite-"
          },
          {
            "text": " followed by six characters, with "
          },
          {
            "code": ".local"
          },
          {
            "text": " or "
          },
          {
            "code": ".lan"
          },
          {
            "text": " after it."
          }
        ],
        [
          {
            "text": "Look for that name in the list of devices of your router, and open the address it gives. This works even when the names do not."
          }
        ],
        [
          {
            "text": "The page says « Cannot reach Solite »? The dongle may be restarting: wait a minute, then reload."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Still nothing: unplug the dongle and plug it back in, wait two minutes, and try again. If it still does not answer, see « When to use the repair » at the end of this page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "You changed your router or your Wi-Fi password"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite keeps trying to join the network it knows, without giving up. If it cannot join it within two minutes of a power-on, it opens its hotspot "
        },
        {
          "code": "Solite-"
        },
        {
          "text": " followed by six characters, for the rest of the 10 minutes after the power-on. So: unplug the dongle, plug it back in, wait two minutes, and repeat "
        },
        {
          "link": "step 3 of the quick start",
          "href": withBase("/en/solite/guide/quick-start/")
        },
        {
          "text": " on your phone. The hotspot opens only after a power-on, never after a restart."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "If the page says the password is wrong, the network is not found or no address came, it says it in those words. Only 2.4 GHz networks are listed."
          }
        ],
        [
          {
            "text": "With a cable, a dongle that gets no address within 60 seconds of a first start opens the hotspot too. A dongle on a cable that stays unplugged for 60 seconds restarts by itself onto Wi-Fi, when Wi-Fi settings are stored."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Solite asks you to unplug it"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Creating the first account, restoring a backup and the factory reset are accepted only within 10 minutes after the dongle was plugged in, so that someone has to be at the dongle. When you are told to unplug the dongle and plug it back in, do exactly that, and try again within 10 minutes. A restart from the interface or an update does not count: only a real power-on does."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "A device stays silent"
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
            "bold": "Devices"
          },
          {
            "text": " and read the column "
          },
          {
            "bold": "Last seen"
          },
          {
            "text": ". A battery sensor may speak only when something happens, so a quiet hour is not always a problem."
          }
        ],
        [
          {
            "text": "Check its battery. A sensor shows a low battery on its row in the room."
          }
        ],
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
            "bold": "Resources"
          },
          {
            "text": " and read the Zigbee line. « last message 12 s ago » means the radio hears something. « no message since the start » or an orange line means the radio hears nothing at all: look at the dongle and its power."
          }
        ],
        [
          {
            "text": "Bring the device closer to the dongle, or to a powered Zigbee device that can relay it, and try it again."
          }
        ],
        [
          {
            "text": "As a last resort, put the device back in pairing mode with pairing allowed. A device that announces itself again is shown again in the list."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "A recipe does nothing"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Is its switch on? A recipe that lost an equipment it needs is disabled, and its journal says why (see "
          },
          {
            "link": "Recipes and modes",
            "href": withBase("/en/solite/guide/recipes-and-modes/")
          },
          {
            "text": ")."
          }
        ],
        [
          {
            "text": "Open its journal: it shows what it saw and what it did."
          }
        ],
        [
          {
            "text": "A motion recipe may wait for the dark (a lux threshold) or be inactive by day: check its settings."
          }
        ],
        [
          {
            "text": "Some motion sensors report only « motion », and Solite counts the room as empty about 90 seconds after the last report. The light goes off the delay of the recipe after that."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "The safe mode, said plainly"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "A banner at the top of every page says: « Safe mode: Solite restarted too often, so its automations are stopped. The interface and the updates still work, and Solite tries again by itself. Restarting it or installing an update also ends it. » It means this: the dongle restarted three times within an hour, or six times within a day, so Solite stopped the part that runs your home (the radio, the recipes) to keep the way in open. You can still log in, read the pages and install an update. Orders and changes are refused for now."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "To get out"
          },
          {
            "text": ": restart the dongle from "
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
            "text": ", "
          },
          {
            "bold": "Restart"
          },
          {
            "text": ", or unplug it and plug it back in, or install an update. Solite also tries again by itself after an hour, then four hours, then every day."
          }
        ],
        [
          {
            "bold": "To find out why"
          },
          {
            "text": ": the "
          },
          {
            "bold": "Health"
          },
          {
            "text": " card of the "
          },
          {
            "bold": "Resources"
          },
          {
            "text": " page gives the last incident, such as a crash, a power dip, or the radio going silent. A power dip points at the power supply or the cable: try another USB charger."
          }
        ],
        [
          {
            "text": "If the banner says the home is not loaded, the dongle could not read its files: see the repair below."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "In safe mode, a backup restore and a factory reset are refused, because they need a power-on. Unplug and plug the dongle back in first."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "When to use the repair"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Use « Repair, keeping the home » on the "
        },
        {
          "link": "install page",
          "href": withBase("/en/solite/install/")
        },
        {
          "text": " when the dongle does not answer at all and the steps above did not help, when an update left it unusable, or when the safe mode keeps coming back. It writes Solite again and keeps your home. Details, and the cases where the repair is refused, are in "
        },
        {
          "link": "Install and repair",
          "href": withBase("/en/solite/guide/install-and-repair/")
        },
        {
          "text": ". Press « Repair » and leave « Save a copy first » ticked: it costs a minute."
        }
      ]
    }
  ]
};
