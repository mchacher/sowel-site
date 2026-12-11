// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/recipes-and-modes/",
  "otherPath": "/fr/solite/guide/recettes-et-modes/",
  "meta": {
    "title": "Recipes and modes in Solite | Sowel",
    "description": "The eight recipes of Solite, how to accept a proposed one or add one by hand, change it, read its journal, find more in the catalogue, and use modes."
  },
  "datePublished": "2026-12-10",
  "title": "Recipes and modes",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "A recipe is a ready-made automation: you pick the room and the equipments, it does the rest, with no server and no cloud. Solite's recipes are the ones of Sowel, with the same names and the same settings. A mode is a switch for the whole home, such as Night or Away."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The eight recipes"
    },
    {
      "kind": "table",
      "head": [
        "Recipe",
        "What it does"
      ],
      "rows": [
        [
          [
            {
              "bold": "Motion Light"
            }
          ],
          [
            {
              "text": "Turns lights on when motion is detected and off after a delay without motion. Can wait for the room to be dark, cut the lights after a safety delay, and follow buttons."
            }
          ]
        ],
        [
          [
            {
              "bold": "Motion Light (Dimmable)"
            }
          ],
          [
            {
              "text": "The same for dimmable lights, with up to three brightness time slots, and it notices when you set the brightness by hand."
            }
          ]
        ],
        [
          [
            {
              "bold": "Switch Light"
            }
          ],
          [
            {
              "text": "A press on a wall switch, a remote or a smart button turns the lights of the room on or off."
            }
          ]
        ],
        [
          [
            {
              "bold": "Schedule On/Off"
            }
          ],
          [
            {
              "text": "Turns equipments on and off on up to three daily windows, at a fixed time, at sunrise or at sunset."
            }
          ]
        ],
        [
          [
            {
              "bold": "State-Triggered Light"
            }
          ],
          [
            {
              "text": "Turns lights on for a fixed time when a watched equipment changes state, for example a gate that opens at night."
            }
          ]
        ],
        [
          [
            {
              "bold": "Presence Thermostat"
            }
          ],
          [
            {
              "text": "Sets a thermostat to a comfort temperature when there is motion and to an eco temperature after a delay without motion. Has a night window and preheating."
            }
          ]
        ],
        [
          [
            {
              "bold": "Presence Heater"
            }
          ],
          [
            {
              "text": "Puts electric heaters in comfort on motion and in eco after a delay without presence."
            }
          ]
        ],
        [
          [
            {
              "bold": "State Watch"
            }
          ],
          [
            {
              "text": "Raises an alarm while an equipment stays in a state you chose, for example a door left open, with an optional delay and time window."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Accept a proposed recipe"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "When you set up a device, Solite looks at the room and proposes the recipes that fit what the room holds. In the window that follows "
        },
        {
          "bold": "Create the equipment"
        },
        {
          "text": ", press "
        },
        {
          "bold": "Add"
        },
        {
          "text": " next to a recipe to make it. If the dongle does not hold that recipe yet, it first downloads it from the catalogue, which needs your network to reach the internet. A recipe that needs settings of your own, such as times, is not added from there: add it from the room's page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Add a recipe by hand"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Open the room in the menu on the left."
          }
        ],
        [
          {
            "text": "In the "
          },
          {
            "bold": "Behaviors"
          },
          {
            "text": " panel, find the "
          },
          {
            "bold": "Recipes"
          },
          {
            "text": " block and press "
          },
          {
            "bold": "+"
          },
          {
            "text": " (or the link "
          },
          {
            "bold": "Add a recipe"
          },
          {
            "text": " when the room has none)."
          }
        ],
        [
          {
            "text": "Pick a recipe. The list shows only the recipes the room's equipments can serve."
          }
        ],
        [
          {
            "text": "Fill the form: the equipments to use, the delays, the times. A star marks what is required."
          }
        ],
        [
          {
            "text": "Press "
          },
          {
            "bold": "Create"
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Change, pause or remove a recipe"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "The switch"
          },
          {
            "text": " on its row enables or disables the recipe."
          }
        ],
        [
          {
            "bold": "Its name"
          },
          {
            "text": " opens its journal: the newest line first, with the time and what the recipe did."
          }
        ],
        [
          {
            "bold": "Settings"
          },
          {
            "text": " (in the journal) reopens the form. At its foot, away from Save, are "
          },
          {
            "bold": "Duplicate"
          },
          {
            "text": ", to make the same recipe in another room, and "
          },
          {
            "bold": "Delete"
          },
          {
            "text": ", which asks first."
          }
        ],
        [
          {
            "text": "While a delay runs, the row counts it down, and an "
          },
          {
            "bold": "Override"
          },
          {
            "text": " pill shows when the recipe was set aside by hand."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "A recipe that lost what it needs",
      "runs": [
        {
          "text": "If you delete an equipment a recipe uses, or remove a binding it needs, Solite disables the recipe and writes why in its journal. Putting the equipment back does not enable it again: switch it on from the room."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "The recipes catalogue"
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
          "bold": "Plugins"
        },
        {
          "text": " lists the recipes in two tabs. "
        },
        {
          "bold": "Installed"
        },
        {
          "text": " shows each recipe with its version and the buttons "
        },
        {
          "bold": "Update"
        },
        {
          "text": " (when a newer version exists) and "
        },
        {
          "bold": "Remove"
        },
        {
          "text": " (press twice: the second press reads « Confirm? »). "
        },
        {
          "bold": "Store"
        },
        {
          "text": " shows the recipes of the catalogue you can install, with "
        },
        {
          "bold": "Install"
        },
        {
          "text": ". A recipe that does not fit this release is greyed, with the reason. A search field filters the tab. Removing a recipe keeps its instances, stopped."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite checks for new recipe versions every hour, along with its own updates. The dongle holds up to eight recipes, four copies of each and sixteen recipes in all; the Resources page shows how full it is."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Modes"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The modes have a page of their own: open "
        },
        {
          "bold": "Modes"
        },
        {
          "text": ". A mode that belongs to a group is one choice among the group's: a tap picks it and turns the others of the group off, a tap on the active one clears the group. A mode with no group is a plain switch. "
        },
        {
          "bold": "Add mode"
        },
        {
          "text": " asks for a name, a group, a description and an icon."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "A mode does something only when you give it actions in a room. In the "
        },
        {
          "bold": "Behaviors"
        },
        {
          "text": " panel of the room, the "
        },
        {
          "bold": "Modes"
        },
        {
          "text": " block has a "
        },
        {
          "bold": "+"
        },
        {
          "text": " that lists the modes with no action here. The gear of a mode opens its actions: an order to one of the room's equipments with its value (for example Garage light, Off), or the enabling or disabling of one of the room's recipes. "
        },
        {
          "bold": "Add action"
        },
        {
          "text": " adds one, and "
        },
        {
          "bold": "Delete"
        },
        {
          "text": " removes the mode's actions from this room. Each change is saved at once."
        }
      ]
    }
  ]
};
