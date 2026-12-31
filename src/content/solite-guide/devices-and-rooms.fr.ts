// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/appareils-et-pieces/",
  "otherPath": "/en/solite/guide/devices-and-rooms/",
  "meta": {
    "title": "Appareils et pièces dans Solite | Sowel",
    "description": "Appairer un appareil Zigbee, le configurer comme équipement dans sa pièce, construire vos pièces, et voir les 18 appareils que Solite gère tels quels."
  },
  "datePublished": "2026-12-10",
  "title": "Appareils et pièces",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite garde les idées de Sowel : un appareil est l'objet réel, un équipement est ce qu'il fait dans une pièce, et une pièce est un endroit de votre maison."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Appareils, équipements et pièces"
    },
    {
      "kind": "table",
      "head": [
        "Mot",
        "Sens"
      ],
      "rows": [
        [
          [
            {
              "bold": "Appareil"
            }
          ],
          [
            {
              "text": "L'objet réel appairé sur le réseau Zigbee : un capteur, un relais, une prise."
            }
          ]
        ],
        [
          [
            {
              "bold": "Équipement"
            }
          ],
          [
            {
              "text": "Ce qu'un appareil fait dans une pièce : une lumière, un volet, un capteur, un thermostat. Plusieurs appareils peuvent servir un seul équipement."
            }
          ]
        ],
        [
          [
            {
              "bold": "Pièce"
            }
          ],
          [
            {
              "text": "Un endroit de votre maison. Solite l'appelle une zone, et une pièce peut en contenir d'autres."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Appairer un appareil"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Ouvrez "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", puis "
          },
          {
            "bold": "Appareils"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Appuyez sur "
          },
          {
            "bold": "Autoriser l'appairage"
          },
          {
            "text": ". Un bandeau affiche « Appairage autorisé : mettez l'appareil en mode appairage », un compte à rebours de 180 secondes et un bouton "
          },
          {
            "bold": "Arrêter"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Mettez l'appareil en mode appairage, comme l'explique sa notice (souvent un appui long sur son bouton)."
          }
        ],
        [
          {
            "text": "L'appareil apparaît dans la liste avec la marque "
          },
          {
            "bold": "Nouveau"
          },
          {
            "text": ", et le bandeau compte ce qu'il a trouvé."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La fenêtre s'ouvre aussi toute seule pendant 180 secondes à chaque branchement du dongle. Les marques "
        },
        {
          "bold": "Nouveau"
        },
        {
          "text": " restent jusqu'à ce que vous quittiez la page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Configurer un appareil"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Appuyez sur "
        },
        {
          "bold": "Configurer"
        },
        {
          "text": " sur la ligne d'un nouvel appareil. Solite lit l'appareil et propose un équipement : son type et ses données, déjà reliées. Vous pouvez changer le nom. Choisissez une pièce, ou "
        },
        {
          "bold": "Une nouvelle pièce..."
        },
        {
          "text": " et nommez-la. Appuyez sur "
        },
        {
          "bold": "Créer l'équipement"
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
          "text": "Un relais à deux sorties, comme le Sonoff MINI DUO, donne un équipement par sortie, chacun avec un nom modifiable. Quand l'équipement existe, la fenêtre propose les recettes qui conviennent à la pièce : voir "
        },
        {
          "link": "Recettes et modes",
          "href": withBase("/fr/solite/guide/recettes-et-modes/")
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
          "text": "Un relais ou une prise est proposé comme "
        },
        {
          "bold": "Prise ou relais"
        },
        {
          "text": ", car rien ne dit à Solite ce qui y est branché. S'il commande une lampe, un radiateur électrique ou un chauffe-eau, choisissez-le dans la liste "
        },
        {
          "bold": "Type"
        },
        {
          "text": " avant de créer l'équipement : les recettes pour les lumières ne voient que les lumières."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "La fenêtre dit « automatisations »",
      "runs": [
        {
          "text": "Dans la fenêtre de configuration, les recettes s'appellent des automatisations. C'est la même chose que les recettes du reste de Solite."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Construire vos pièces"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Ouvrez "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", puis "
        },
        {
          "bold": "Topologie"
        },
        {
          "text": ". Appuyez sur "
        },
        {
          "bold": "Ajouter une zone"
        },
        {
          "text": " pour créer une pièce sous la maison, ou "
        },
        {
          "bold": "Ajouter une sous-zone"
        },
        {
          "text": " pour en créer une dans une autre pièce. Vous pouvez changer le nom d'une pièce, son parent et sa description, et la supprimer. Solite refuse de supprimer une pièce qui contient encore des sous-pièces ou des équipements. Le niveau le plus haut, votre maison, peut être renommé mais jamais supprimé ni déplacé."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Équipements"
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
          "bold": "Équipements"
        },
        {
          "text": " liste tous les équipements, groupés par pièce. "
        },
        {
          "bold": "Ajouter un équipement"
        },
        {
          "text": " en crée un à la main en deux étapes : son type, son nom et sa pièce, puis les appareils qui le servent. Vous pouvez n'en choisir aucun et les ajouter plus tard. Quand un appareil offre plusieurs sorties, Solite demande quel canal relier."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Les types sont : lumière (marche/arrêt), lumière (dimmable), lumière (couleur), volet, capteur, prise ou relais, bouton ou télécommande, thermostat, radiateur électrique, chauffe-eau, vanne d'arrosage, trois sortes de compteur d'énergie (sous-compteur, principal, production), électroménager, store banne, porte, portail, pompe de piscine, volet de piscine et ventilation (VMC)."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page d'un équipement montre ses valeurs et ses commandes, et une carte "
        },
        {
          "bold": "Configuration"
        },
        {
          "text": ". Vous y passez l'équipement de "
        },
        {
          "bold": "Activé"
        },
        {
          "text": " à "
        },
        {
          "bold": "Désactivé"
        },
        {
          "text": ", changez ses appareils avec "
        },
        {
          "bold": "Changer d'appareil"
        },
        {
          "text": ", et voyez ses liaisons, c'est-à-dire les liens entre les noms de l'équipement (état, luminosité, batterie) et les données de ses appareils. La plupart des gens n'ont jamais besoin des liaisons : Configurer les fait."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page trace aussi un an d'historique : choisissez une mesure (température, humidité, puissance, batterie...) et une période de 6 heures, 24 heures, 7 jours, 30 jours ou un an. Solite garde ainsi jusqu'à 32 mesures. Les courbes survivent à un redémarrage ; une coupure de courant perd environ la dernière heure."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Dernière activité et suppression d'un appareil"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page Appareils a une colonne "
        },
        {
          "bold": "Vu le"
        },
        {
          "text": " : quand chaque appareil a parlé pour la dernière fois, ou « jamais ». Un clic sur une ligne ouvre la page de l'appareil, avec ses données (valeur, unité, date de changement) et les ordres qu'il accepte. La corbeille supprime l'appareil de Solite après confirmation. L'appareil reste dans le réseau Zigbee : l'appairer de nouveau le ramène."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Appareils qui fonctionnent tels quels"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Dix-huit appareils sont vérifiés d'après les définitions de Zigbee2MQTT : Solite sait ce qu'ils rapportent, ce qu'ils acceptent et comment les configurer."
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Marque",
        "Modèle",
        "Devient"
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
              "text": "Bouton SNZB-01"
            }
          ],
          [
            {
              "text": "Bouton ou télécommande"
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
              "text": "SNZB-02 (température et humidité), SNZB-03 (mouvement), SNZB-04 (porte et fenêtre)"
            }
          ],
          [
            {
              "text": "Capteur"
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
              "text": "Relais ZBMINIL2, prise S26R2ZB"
            }
          ],
          [
            {
              "text": "Prise ou relais"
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
              "text": "WSDCGQ11LM météo, MCCGQ11LM porte et fenêtre, RTCGQ11LM mouvement et luminosité, SJCGQ11LM fuite d'eau"
            }
          ],
          [
            {
              "text": "Capteur"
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
              "text": "Mini interrupteur WXKG11LM"
            }
          ],
          [
            {
              "text": "Bouton ou télécommande"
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
              "text": "Prise Wiser, relais Odace"
            }
          ],
          [
            {
              "text": "Prise ou relais"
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
              "text": "Variateur à bouton-poussoir Odace"
            }
          ],
          [
            {
              "text": "Lumière (Dimmable)"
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
              "text": "Vanne de radiateur Wiser"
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
              "text": "Prise Netatmo"
            }
          ],
          [
            {
              "text": "Prise ou relais"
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
              "text": "Variateur sans neutre"
            }
          ],
          [
            {
              "text": "Lumière (Dimmable)"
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
              "text": "Interrupteur de volet Netatmo"
            }
          ],
          [
            {
              "text": "Volet"
            }
          ]
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Tout autre appareil Zigbee est reconnu d'après les fonctions standard qu'il annonce : une prise, une lumière ou un capteur d'une autre marque fonctionne donc souvent aussi. Seuls les appareils ci-dessus sont testés."
        }
      ]
    }
  ]
};
