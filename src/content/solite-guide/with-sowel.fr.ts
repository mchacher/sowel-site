// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/avec-sowel/",
  "otherPath": "/en/solite/guide/with-sowel/",
  "meta": {
    "title": "Solite avec Sowel | Sowel",
    "description": "Rattacher Solite à un Sowel avec un code à six chiffres, voir ce que Sowel en montre, ce qui se passe quand le lien tombe, et comment le détacher."
  },
  "datePublished": "2026-12-10",
  "title": "Solite avec Sowel",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite fonctionne seul, et il peut aussi devenir une annexe d'un Sowel qui tourne sur un serveur. Une fois rattaché, Sowel affiche et commande les équipements de Solite à côté du reste de votre maison. Solite reste le propriétaire : vous continuez à faire ses pièces, ses équipements et ses recettes sur Solite."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Rattacher Solite à un Sowel"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Seul un administrateur peut rattacher un Solite, des deux côtés. Il vous faut Solite et Sowel ouverts en même temps, sur le même réseau. Depuis la version 0.15.0, Solite demande Sowel 1.109.0 ou plus récent : mettez Sowel à jour d'abord."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Sur Solite, ouvrez "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", puis "
          },
          {
            "bold": "Sowel"
          },
          {
            "text": ". La carte "
          },
          {
            "bold": "Lien avec Sowel"
          },
          {
            "text": " indique "
          },
          {
            "bold": "Non rattaché"
          },
          {
            "text": ". Appuyez sur "
          },
          {
            "bold": "Rattacher à Sowel"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Solite affiche deux valeurs : "
          },
          {
            "bold": "l'adresse du Solite"
          },
          {
            "text": " et un "
          },
          {
            "bold": "code d'appairage"
          },
          {
            "text": " à six chiffres, valable 5 minutes. Sous l'adresse, Solite donne aussi son nom, comme "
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
            "text": "Dans Sowel, ouvrez "
          },
          {
            "bold": "Administration"
          },
          {
            "text": ", puis "
          },
          {
            "bold": "Solite"
          },
          {
            "text": ", et appuyez sur "
          },
          {
            "bold": "Rattacher un Solite"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Saisissez l'adresse (ou le nom), le code, un nom pour le Solite dans Sowel, comme Garage, et la zone parente sous laquelle iront ses pièces. Appuyez sur "
          },
          {
            "bold": "Rattacher"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "En quelques secondes, la carte de Solite passe de "
          },
          {
            "bold": "En attente de Sowel"
          },
          {
            "text": " à "
          },
          {
            "bold": "Rattaché"
          },
          {
            "text": ", et indique "
          },
          {
            "bold": "Connecté"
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
        "src": withBase("/img/fr/solite/guide/sowel-link.webp"),
        "alt": "La carte Lien avec Sowel sur Solite : l'état En attente de Sowel, l'adresse de Solite, et un code d'appairage avec son compte à rebours.",
        "width": 1200,
        "height": 470
      },
      "caption": "Solite attend Sowel : vous saisissez l'adresse et le code dans Sowel."
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Le manuel de Sowel",
      "runs": [
        {
          "text": "Le côté Sowel du lien est décrit dans le "
        },
        {
          "link": "manuel de Sowel",
          "href": "https://docs.sowel.org/fr/user/annexes/"
        },
        {
          "text": ", avec les messages que son formulaire peut afficher et quoi faire pour chacun. Sowel peut aussi lister les Solite qu'il entend sur le réseau, ce qui évite de taper l'adresse."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Dans Sowel"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une fois rattaché, le Solite apparaît dans l'arbre des pièces de Sowel comme une zone sous la zone parente que vous avez choisie, avec ses pièces à l'intérieur. Chaque équipement de Solite est un équipement de Sowel, dans sa pièce, et chaque appareil est un appareil de Sowel."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Les valeurs sont en direct : une lumière allumée sur Solite apparaît allumée dans Sowel en moins d'une seconde."
          }
        ],
        [
          {
            "text": "La zone parente compte les lumières, volets, mouvements et températures du Solite avec les vôtres."
          }
        ],
        [
          {
            "text": "Vous pouvez commander les équipements de Solite depuis Sowel : une carte, un ordre de zone, une recette ou un mode de Sowel. Solite applique ses propres règles et peut refuser."
          }
        ],
        [
          {
            "text": "Les recettes de Solite apparaissent dans Sowel, en lecture seule, dans un groupe "
          },
          {
            "bold": "Tourne sur Solite"
          },
          {
            "text": ", avec un lien vers Solite pour les modifier. Les modes de Solite qui sont actifs apparaissent sur sa carte. Les modes de Solite et ceux de Sowel sont séparés : un mode appelé Nuit de chaque côté fait deux modes."
          }
        ],
        [
          {
            "text": "Sowel signale qu'une mise à jour est disponible sur Solite, et mène à Solite pour l'installer."
          }
        ]
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/fr/solite/in-sowel.webp"),
        "alt": "Une pièce d'un Solite dans Sowel : dans l'arbre de la maison, avec ses équipements et les recettes qui tournent sur Solite.",
        "width": 1280,
        "height": 800
      },
      "caption": "Vue depuis Sowel, une pièce de Solite et ses équipements, marqués comme appartenant à Solite."
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sowel marque les pièces, équipements et appareils de Solite comme appartenant à Solite, masque leurs boutons de modification, et refuse tout changement fait de son côté. Un bouton "
        },
        {
          "bold": "Ouvrir Solite"
        },
        {
          "text": " mène aux pages de Solite, où on les modifie."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Quand le lien tombe"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite continue seul : ses recettes tournent toujours, parce qu'elles tournent sur le dongle. Sowel ne supprime rien. Après une minute sans réponse, il montre les appareils et équipements de Solite comme hors ligne, et indique "
        },
        {
          "bold": "Injoignable"
        },
        {
          "text": " sur sa carte. Il réessaie toutes les 10 secondes, et quand Solite revient, les valeurs reviennent toutes seules. Ce qui s'est passé pendant l'interruption manque dans l'historique de Sowel. Un ordre de Sowel échoue aussitôt tant que le lien est coupé, et n'est pas gardé pour plus tard."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Détacher"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sur Solite, la carte "
        },
        {
          "bold": "Lien avec Sowel"
        },
        {
          "text": " montre le lien : "
        },
        {
          "bold": "Connecté"
        },
        {
          "text": " ou "
        },
        {
          "bold": "Non connecté"
        },
        {
          "text": ", l'adresse de Sowel et depuis quand. "
        },
        {
          "bold": "Détacher de Sowel"
        },
        {
          "text": " demande confirmation (« Sowel n'aura plus accès à Solite ») et coupe le lien aussitôt. Sowel peut aussi retirer le Solite de son côté, ce qui demande à Solite de l'oublier."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Un redémarrage de Solite garde le lien. Une réinitialisation d'usine l'efface."
          }
        ],
        [
          {
            "text": "Une sauvegarde ne transporte pas le lien : rattachez de nouveau après une restauration."
          }
        ],
        [
          {
            "text": "Un Sowel rattache jusqu'à 8 Solite. Ils se parlent en HTTP simple, sur votre réseau local seulement."
          }
        ]
      ]
    }
  ]
};
