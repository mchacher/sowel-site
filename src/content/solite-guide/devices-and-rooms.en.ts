// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const en: Article = {
  "lang": "en",
  "type": "guide",
  "path": "/en/solite/guide/devices-and-rooms/",
  "otherPath": "/fr/solite/guide/appareils-et-pieces/",
  "meta": {
    "title": "Devices and rooms in Solite | Sowel",
    "description": "Pair a Zigbee device, set it up as an equipment in its room, build your rooms, and see which 18 devices Solite handles out of the box."
  },
  "datePublished": "2026-12-10",
  "title": "Devices and rooms",
  "byline": "Marc Chachereau, creator of Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite keeps the ideas of Sowel: a device is the real object, an equipment is what it does in a room, and a room is a place of your home."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Devices, equipments and rooms"
    },
    {
      "kind": "table",
      "head": [
        "Word",
        "Meaning"
      ],
      "rows": [
        [
          [
            {
              "bold": "Device"
            }
          ],
          [
            {
              "text": "The real object paired on the Zigbee network: a sensor, a relay, a plug."
            }
          ]
        ],
        [
          [
            {
              "bold": "Equipment"
            }
          ],
          [
            {
              "text": "What a device does in a room: a light, a shutter, a sensor, a thermostat. Several devices can serve one equipment."
            }
          ]
        ],
        [
          [
            {
              "bold": "Room"
            }
          ],
          [
            {
              "text": "A place of your home. Solite calls it a zone, and a room can hold other rooms."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Pair a device"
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
            "text": ", then "
          },
          {
            "bold": "Devices"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Press "
          },
          {
            "bold": "Allow pairing"
          },
          {
            "text": ". A strip shows « Pairing allowed: put the device in pairing mode », a countdown of 180 seconds and a "
          },
          {
            "bold": "Stop"
          },
          {
            "text": " button."
          }
        ],
        [
          {
            "text": "Put the device in pairing mode, as its manual says (often a long press on its button)."
          }
        ],
        [
          {
            "text": "The device shows up in the list with the mark "
          },
          {
            "bold": "New"
          },
          {
            "text": ", and the strip counts what it found."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The window also opens by itself for 180 seconds each time the dongle is plugged in. The marks "
        },
        {
          "bold": "New"
        },
        {
          "text": " stay until you leave the page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Set up a device"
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
          "text": " on the row of a new device. Solite reads the device and proposes an equipment: its type and its data, already connected. You can change the name. Pick a room, or choose "
        },
        {
          "bold": "A new room..."
        },
        {
          "text": " and name it. Press "
        },
        {
          "bold": "Create the equipment"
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
          "text": "A relay with two outputs, such as the Sonoff MINI DUO, gives one equipment for each output, each with a name you can edit. When the equipment exists, the window offers the recipes that fit the room: see "
        },
        {
          "link": "Recipes and modes",
          "href": withBase("/en/solite/guide/recipes-and-modes/")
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
          "text": "A relay or a plug is proposed as "
        },
        {
          "bold": "Plug or relay"
        },
        {
          "text": ", because nothing tells Solite what is wired to it. If it drives a lamp, an electric heater or a water heater, pick that in the "
        },
        {
          "bold": "Type"
        },
        {
          "text": " list before you create the equipment: the recipes for lights only see the lights."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "The window says « automations »",
      "runs": [
        {
          "text": "In the set up window, recipes are called automations. They are the same thing as the recipes of the rest of Solite."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Build your rooms"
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
          "bold": "Home Topology"
        },
        {
          "text": ". Press "
        },
        {
          "bold": "Add zone"
        },
        {
          "text": " to make a room under the home, or "
        },
        {
          "bold": "Add sub-zone"
        },
        {
          "text": " to make one inside another room. You can change a room's name, its parent and its description, and delete it. Solite refuses to delete a room that still holds sub-rooms or equipments. The top level, your home, can be renamed but never deleted or moved."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Equipments"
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
          "bold": "Equipments"
        },
        {
          "text": " lists every equipment, grouped by room. "
        },
        {
          "bold": "Add equipment"
        },
        {
          "text": " makes one by hand in two steps: its type, its name and its room, then the devices that serve it. You may pick no device and add them later. When a device offers several outputs, Solite asks which channel to bind."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The types are: light (on/off), light (dimmable), light (color), shutter, sensor, plug or relay, button or remote, thermostat, electric heater, water heater, water valve, three kinds of energy meter (sub-meter, main, production), appliance, awning, door, gate, pool pump, pool cover and ventilation (VMC)."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "An equipment's page shows its values and its controls, and a "
        },
        {
          "bold": "Configuration"
        },
        {
          "text": " card. There you switch the equipment between "
        },
        {
          "bold": "Enabled"
        },
        {
          "text": " and "
        },
        {
          "bold": "Disabled"
        },
        {
          "text": ", change its devices with "
        },
        {
          "bold": "Change device"
        },
        {
          "text": ", and see its bindings, the links between the equipment's names (state, brightness, battery) and the data of its devices. Most people never need the bindings: Set up makes them."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The page also draws a year of history: pick a measure (temperature, humidity, power, battery...) and a range of 6 hours, 24 hours, 7 days, 30 days or a year. Solite keeps up to 32 measures this way. The curves survive a restart; a power cut loses the last hour or so."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Last seen and deleting a device"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "The Devices page has a "
        },
        {
          "bold": "Last seen"
        },
        {
          "text": " column: when each device last spoke, or « never ». A click on a row opens the device's page, with its data (value, unit, when it changed) and the orders it accepts. The bin deletes the device from Solite after a confirmation. The device stays in the Zigbee network, so pairing it again brings it back."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Devices that work out of the box"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Eighteen devices are checked against the definitions of Zigbee2MQTT: Solite knows what they report, what they accept and how to set them up."
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Brand",
        "Model",
        "Becomes"
      ],
      "rows": [
        [
          [
            {
              "text": "Sonoff"
            }
          ],
          [
            {
              "text": "SNZB-01 button"
            }
          ],
          [
            {
              "text": "Button or remote"
            }
          ]
        ],
        [
          [
            {
              "text": "Sonoff"
            }
          ],
          [
            {
              "text": "SNZB-02 (temperature and humidity), SNZB-03 (motion), SNZB-04 (door and window)"
            }
          ],
          [
            {
              "text": "Sensor"
            }
          ]
        ],
        [
          [
            {
              "text": "Sonoff"
            }
          ],
          [
            {
              "text": "ZBMINIL2 relay, S26R2ZB plug"
            }
          ],
          [
            {
              "text": "Plug or relay"
            }
          ]
        ],
        [
          [
            {
              "text": "Aqara"
            }
          ],
          [
            {
              "text": "WSDCGQ11LM weather, MCCGQ11LM door and window, RTCGQ11LM motion and light, SJCGQ11LM water leak"
            }
          ],
          [
            {
              "text": "Sensor"
            }
          ]
        ],
        [
          [
            {
              "text": "Aqara"
            }
          ],
          [
            {
              "text": "WXKG11LM mini switch"
            }
          ],
          [
            {
              "text": "Button or remote"
            }
          ]
        ],
        [
          [
            {
              "text": "Schneider"
            }
          ],
          [
            {
              "text": "Wiser smart plug, Odace relay"
            }
          ],
          [
            {
              "text": "Plug or relay"
            }
          ]
        ],
        [
          [
            {
              "text": "Schneider"
            }
          ],
          [
            {
              "text": "Odace push-button dimmer"
            }
          ],
          [
            {
              "text": "Light (Dimmable)"
            }
          ]
        ],
        [
          [
            {
              "text": "Schneider"
            }
          ],
          [
            {
              "text": "Wiser radiator valve"
            }
          ],
          [
            {
              "text": "Thermostat"
            }
          ]
        ],
        [
          [
            {
              "text": "Legrand"
            }
          ],
          [
            {
              "text": "Netatmo outlet"
            }
          ],
          [
            {
              "text": "Plug or relay"
            }
          ]
        ],
        [
          [
            {
              "text": "Legrand"
            }
          ],
          [
            {
              "text": "Dimmer without neutral"
            }
          ],
          [
            {
              "text": "Light (Dimmable)"
            }
          ]
        ],
        [
          [
            {
              "text": "Legrand"
            }
          ],
          [
            {
              "text": "Netatmo shutter switch"
            }
          ],
          [
            {
              "text": "Shutter"
            }
          ]
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Any other Zigbee device is recognised by the standard things it says it can do, so a plug, a light or a sensor of another brand often works too. Only the devices above are tested."
        }
      ]
    }
  ]
};
