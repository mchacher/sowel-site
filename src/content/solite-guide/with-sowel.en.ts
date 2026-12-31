// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/with-sowel/",
  "otherPath": "/fr/solite/guide/avec-sowel/",
  "meta": {
    "title": "Solite with Sowel | Sowel",
    "description": "Attach Solite to a Sowel with a six-digit code, see what Sowel shows of it, what happens when the link drops, and how to detach it."
  },
  "datePublished": "2026-12-10",
  "title": "Solite with Sowel",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite works alone, and it can also become an annex of a Sowel that runs on a server. Once attached, Sowel shows and orders Solite's equipments next to the rest of your home. Solite stays the owner: you still make its rooms, equipments and recipes on Solite."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Attach Solite to a Sowel"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Only an administrator can attach a Solite, on both sides. You need Solite and Sowel open at the same time, on the same network. Since release 0.15.0, Solite needs Sowel 1.109.0 or later: update Sowel first."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "On Solite, open "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", then "
          },
          {
            "bold": "Sowel"
          },
          {
            "text": ". The card "
          },
          {
            "bold": "Link with Sowel"
          },
          {
            "text": " says "
          },
          {
            "bold": "Not attached"
          },
          {
            "text": ". Press "
          },
          {
            "bold": "Attach to Sowel"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Solite shows two values: "
          },
          {
            "bold": "Solite's address"
          },
          {
            "text": " and a "
          },
          {
            "bold": "Pairing code"
          },
          {
            "text": " of six digits, valid for 5 minutes. Under the address, Solite also gives its name, such as "
          },
          {
            "code": "solite-ab12cd.local"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "In Sowel, open "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", then "
          },
          {
            "bold": "Solite"
          },
          {
            "text": ", and press "
          },
          {
            "bold": "Attach a Solite"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Type the address (or the name), the code, a name for the Solite in Sowel, such as Garage, and the parent zone its rooms will go under. Press "
          },
          {
            "bold": "Attach"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "In a few seconds, Solite's card goes from "
          },
          {
            "bold": "Waiting for Sowel"
          },
          {
            "text": " to "
          },
          {
            "bold": "Attached"
          },
          {
            "text": ", and says "
          },
          {
            "bold": "Connected"
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/guide/sowel-link.webp"),
        "alt": "The Link with Sowel card on Solite: the status Waiting for Sowel, Solite's address, and a pairing code with its countdown.",
        "width": 1200,
        "height": 470
      },
      "caption": "Solite waits for Sowel: you type the address and the code in Sowel."
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Sowel's own manual",
      "runs": [
        {
          "text": "Sowel's side of the link is described in "
        },
        {
          "link": "Sowel's manual",
          "href": "https://docs.sowel.org/user/annexes/"
        },
        {
          "text": ", with the messages its form can show and what to do about each. Sowel can also list the Solite boxes it hears on the network, which saves typing the address."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "In Sowel"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Once attached, the Solite appears in Sowel's tree of rooms as a zone under the parent zone you chose, with its rooms inside. Each equipment of Solite is an equipment of Sowel, in its room, and each device is a device of Sowel."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Values are live: a light switched on at Solite shows as on in Sowel within a second."
          }
        ],
        [
          {
            "text": "The parent zone counts the Solite's lights, shutters, motion and temperatures with yours."
          }
        ],
        [
          {
            "text": "You can order Solite's equipments from Sowel: a card, a zone order, a recipe or a mode of Sowel. Solite applies its own rules and may refuse."
          }
        ],
        [
          {
            "text": "The recipes of Solite show in Sowel, read only, in a group "
          },
          {
            "bold": "Runs on Solite"
          },
          {
            "text": ", with a link to Solite to change them. Solite's modes that are on show on its card. Solite's modes and Sowel's modes are separate: a mode called Night on each side is two modes."
          }
        ],
        [
          {
            "text": "Sowel shows when an update is available on Solite, and leads to Solite to install it."
          }
        ]
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/en/solite/in-sowel.webp"),
        "alt": "A room of a Solite inside Sowel: in the home's tree, with its equipments and the recipes that run on Solite.",
        "width": 1280,
        "height": 800
      },
      "caption": "Seen from Sowel, a room of Solite and its equipments, marked as belonging to Solite."
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sowel marks Solite's rooms, equipments and devices as belonging to Solite, hides their edit buttons, and refuses any change made from its side. A button "
        },
        {
          "bold": "Open Solite"
        },
        {
          "text": " leads to Solite's own pages, where they are changed."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "When the link drops"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite carries on alone: its recipes keep running, because they run on the dongle. Sowel does not delete anything. After a minute without an answer, it shows Solite's devices and equipments as offline, and says "
        },
        {
          "bold": "Unreachable"
        },
        {
          "text": " on its card. It tries again every 10 seconds, and when Solite is back, the values return by themselves. What happened during the gap is missing from Sowel's history. An order from Sowel fails at once while the link is down, and is not kept for later."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Detach"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "On Solite, the card "
        },
        {
          "bold": "Link with Sowel"
        },
        {
          "text": " shows the link: "
        },
        {
          "bold": "Connected"
        },
        {
          "text": " or "
        },
        {
          "bold": "Not connected"
        },
        {
          "text": ", Sowel's address and since when. "
        },
        {
          "bold": "Detach from Sowel"
        },
        {
          "text": " asks for confirmation (« Sowel will no longer have access to Solite »), and cuts the link at once. Sowel can also remove the Solite on its side, which asks Solite to forget it."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "A restart of Solite keeps the link. A factory reset erases it."
          }
        ],
        [
          {
            "text": "A backup does not carry the link: attach again after a restore."
          }
        ],
        [
          {
            "text": "A Sowel attaches up to 8 Solite. They talk in plain HTTP on your home network only."
          }
        ]
      ]
    }
  ]
};
