// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/recettes-et-modes/",
  "otherPath": "/en/solite/guide/recipes-and-modes/",
  "meta": {
    "title": "Recettes et modes dans Solite | Sowel",
    "description": "Les huit recettes de Solite, comment accepter une recette proposée ou en ajouter une à la main, la modifier, lire son journal, en trouver d'autres dans le catalogue, et utiliser les modes."
  },
  "datePublished": "2026-12-10",
  "title": "Recettes et modes",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une recette est une automatisation toute faite : vous choisissez la pièce et les équipements, elle fait le reste, sans serveur et sans cloud. Les recettes de Solite sont celles de Sowel, avec les mêmes noms et les mêmes réglages. Un mode est un interrupteur pour toute la maison, comme Nuit ou Absence."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Les huit recettes"
    },
    {
      "kind": "table",
      "head": [
        "Recette",
        "Ce qu'elle fait"
      ],
      "rows": [
        [
          [
            {
              "bold": "Lumière sur mouvement"
            }
          ],
          [
            {
              "text": "Allume des lumières quand un mouvement est détecté et les éteint après un délai sans mouvement. Peut attendre que la pièce soit sombre, couper les lumières après un délai de sécurité, et suivre des boutons."
            }
          ]
        ],
        [
          [
            {
              "bold": "Lumière dimmable sur mouvement"
            }
          ],
          [
            {
              "text": "La même chose pour des lumières dimmables, avec jusqu'à trois plages horaires de luminosité, et elle remarque quand vous réglez la luminosité à la main."
            }
          ]
        ],
        [
          [
            {
              "bold": "Lumière sur interrupteur"
            }
          ],
          [
            {
              "text": "Un appui sur un interrupteur mural, une télécommande ou un bouton intelligent allume ou éteint les lumières de la pièce."
            }
          ]
        ],
        [
          [
            {
              "bold": "Programmation horaire"
            }
          ],
          [
            {
              "text": "Allume et éteint des équipements sur jusqu'à trois créneaux par jour, à heure fixe, au lever ou au coucher du soleil."
            }
          ]
        ],
        [
          [
            {
              "bold": "Lumière sur changement d'état"
            }
          ],
          [
            {
              "text": "Allume des lumières pour une durée fixe quand un équipement surveillé change d'état, par exemple un portail qui s'ouvre la nuit."
            }
          ]
        ],
        [
          [
            {
              "bold": "Thermostat présence"
            }
          ],
          [
            {
              "text": "Règle un thermostat sur une température de confort quand il y a du mouvement et sur une température éco après un délai sans mouvement. A une plage de nuit et un préchauffage."
            }
          ]
        ],
        [
          [
            {
              "bold": "Chauffage présence"
            }
          ],
          [
            {
              "text": "Met des radiateurs électriques en confort sur mouvement et en éco après un délai sans présence."
            }
          ]
        ],
        [
          [
            {
              "bold": "Surveillance d'état"
            }
          ],
          [
            {
              "text": "Déclenche une alarme tant qu'un équipement reste dans un état que vous avez choisi, par exemple une porte restée ouverte, avec un délai et une plage horaire facultatifs."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Accepter une recette proposée"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Quand vous configurez un appareil, Solite regarde la pièce et propose les recettes qui conviennent à ce qu'elle contient. Dans la fenêtre qui suit "
        },
        {
          "bold": "Créer l'équipement"
        },
        {
          "text": ", appuyez sur "
        },
        {
          "bold": "Ajouter"
        },
        {
          "text": " à côté d'une recette pour la créer. Si le dongle ne possède pas encore cette recette, il la télécharge d'abord depuis le catalogue, ce qui demande que votre réseau accède à internet. Une recette qui demande des réglages de votre part, comme des horaires, ne s'ajoute pas de là : ajoutez-la depuis la page de la pièce."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Ajouter une recette à la main"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Ouvrez la pièce dans le menu de gauche."
          }
        ],
        [
          {
            "text": "Dans le panneau "
          },
          {
            "bold": "Comportements"
          },
          {
            "text": ", trouvez le bloc "
          },
          {
            "bold": "Recettes"
          },
          {
            "text": " et appuyez sur "
          },
          {
            "bold": "+"
          },
          {
            "text": " (ou sur le lien "
          },
          {
            "bold": "Ajouter une recette"
          },
          {
            "text": " quand la pièce n'en a aucune)."
          }
        ],
        [
          {
            "text": "Choisissez une recette. La liste ne montre que les recettes que les équipements de la pièce peuvent servir."
          }
        ],
        [
          {
            "text": "Remplissez le formulaire : les équipements à utiliser, les délais, les horaires. Une étoile marque ce qui est obligatoire."
          }
        ],
        [
          {
            "text": "Appuyez sur "
          },
          {
            "bold": "Créer"
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Modifier, mettre en pause ou retirer une recette"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "L'interrupteur"
          },
          {
            "text": " sur sa ligne active ou désactive la recette."
          }
        ],
        [
          {
            "bold": "Son nom"
          },
          {
            "text": " ouvre son journal : la ligne la plus récente d'abord, avec l'heure et ce que la recette a fait."
          }
        ],
        [
          {
            "bold": "Réglages"
          },
          {
            "text": " (dans le journal) rouvre le formulaire. À son pied, loin du bouton d'enregistrement, se trouvent "
          },
          {
            "bold": "Dupliquer"
          },
          {
            "text": ", pour faire la même recette dans une autre pièce, et "
          },
          {
            "bold": "Supprimer"
          },
          {
            "text": ", qui demande confirmation."
          }
        ],
        [
          {
            "text": "Pendant qu'un délai court, la ligne le décompte, et une pastille "
          },
          {
            "bold": "Dérogation"
          },
          {
            "text": " apparaît quand la recette a été écartée à la main."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Une recette qui a perdu ce dont elle a besoin",
      "runs": [
        {
          "text": "Si vous supprimez un équipement qu'utilise une recette, ou une liaison dont elle a besoin, Solite désactive la recette et écrit pourquoi dans son journal. Remettre l'équipement ne la réactive pas : rallumez-la depuis la pièce."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Le catalogue de recettes"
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
          "text": " liste les recettes en deux onglets. "
        },
        {
          "bold": "Installés"
        },
        {
          "text": " montre chaque recette avec sa version et les boutons "
        },
        {
          "bold": "Mettre à jour"
        },
        {
          "text": " (quand une version plus récente existe) et "
        },
        {
          "bold": "Retirer"
        },
        {
          "text": " (appuyez deux fois : le second appui dit « Confirmer ? »). "
        },
        {
          "bold": "Catalogue"
        },
        {
          "text": " montre les recettes du catalogue que vous pouvez installer, avec "
        },
        {
          "bold": "Installer"
        },
        {
          "text": ". Une recette qui ne convient pas à cette version est grisée, avec la raison. Un champ de recherche filtre l'onglet. Retirer une recette garde ses instances, à l'arrêt."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite cherche chaque heure de nouvelles versions de recettes, en même temps que ses propres mises à jour. Le dongle peut contenir jusqu'à huit recettes, quatre exemplaires de chacune et seize exemplaires au total ; la page Ressources montre son remplissage."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Les modes"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Les modes ont leur propre page : ouvrez "
        },
        {
          "bold": "Modes"
        },
        {
          "text": ". Un mode qui appartient à un groupe est un choix parmi ceux du groupe : un appui le choisit et éteint les autres du groupe, un appui sur le mode actif vide le groupe. Un mode sans groupe est un simple interrupteur. "
        },
        {
          "bold": "Ajouter un mode"
        },
        {
          "text": " demande un nom, un groupe, une description et une icône."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Un mode ne fait quelque chose que si vous lui donnez des actions dans une pièce. Dans le panneau "
        },
        {
          "bold": "Comportements"
        },
        {
          "text": " de la pièce, le bloc "
        },
        {
          "bold": "Modes"
        },
        {
          "text": " a un "
        },
        {
          "bold": "+"
        },
        {
          "text": " qui liste les modes sans action ici. L'engrenage d'un mode ouvre ses actions : un ordre à l'un des équipements de la pièce avec sa valeur (par exemple Lumière du garage, Éteint), ou l'activation ou la désactivation de l'une des recettes de la pièce. "
        },
        {
          "bold": "Ajouter une action"
        },
        {
          "text": " en ajoute une, et "
        },
        {
          "bold": "Supprimer"
        },
        {
          "text": " retire les actions du mode dans cette pièce. Chaque changement est enregistré aussitôt."
        }
      ]
    }
  ]
};
