// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/sauvegarde-et-mises-a-jour/",
  "otherPath": "/en/solite/guide/backup-and-updates/",
  "meta": {
    "title": "Sauvegarde et mises à jour | Sowel",
    "description": "Exporter toute la maison dans un fichier chiffré et la restaurer, laisser Solite chercher des mises à jour chaque heure et en installer une, redémarrer le dongle, ou tout effacer avec la réinitialisation d'usine."
  },
  "datePublished": "2026-12-10",
  "title": "Sauvegarde et mises à jour",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite a un fichier de sauvegarde que vous faites vous-même, des mises à jour qui viennent du dongle lui-même, et une réinitialisation d'usine pour le jour où vous voulez repartir de zéro. Les trois se trouvent dans le menu Administration."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Sauvegarder la maison"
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
          "bold": "Sauvegarde"
        },
        {
          "text": ". Sous "
        },
        {
          "bold": "Exporter"
        },
        {
          "text": ", choisissez un mot de passe de 8 à 128 caractères, saisissez-le deux fois et appuyez sur "
        },
        {
          "bold": "Exporter"
        },
        {
          "text": ". Cela prend quelques secondes. Votre navigateur enregistre un fichier nommé comme "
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
          "text": "Un seul fichier chiffré contient tout Solite : appareils, pièces, équipements, recettes (avec les recettes installées), réglages, compteurs d'énergie et réseau Zigbee, ce qui vous évite en général d'appairer de nouveau chaque appareil sur un nouveau dongle. Le mot de passe que vous avez choisi le protège."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "Gardez le mot de passe",
      "runs": [
        {
          "text": "Sans le mot de passe, le fichier ne peut pas être restauré, et personne ne peut le récupérer pour vous. Gardez le fichier et le mot de passe loin du dongle, par exemple dans un gestionnaire de mots de passe."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Trois choses ne sont pas dans le fichier : les courbes de vos équipements, le lien avec un Sowel (rattachez-le de nouveau, voir "
        },
        {
          "link": "Solite avec Sowel",
          "href": withBase("/fr/solite/guide/avec-sowel/")
        },
        {
          "text": "), et l'état et les journaux des recettes, qui repartent vides."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Restaurer une sauvegarde"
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
            "text": ", "
          },
          {
            "bold": "Sauvegarde"
          },
          {
            "text": ". Sous "
          },
          {
            "bold": "Restaurer"
          },
          {
            "text": ", choisissez le fichier "
          },
          {
            "code": ".slb"
          },
          {
            "text": " et saisissez le mot de passe avec lequel il a été fait."
          }
        ],
        [
          {
            "text": "Cochez "
          },
          {
            "bold": "Restaurer aussi les réglages Wi-Fi"
          },
          {
            "text": " si le dongle doit prendre le Wi-Fi de la sauvegarde, et "
          },
          {
            "bold": "Restaurer aussi les comptes"
          },
          {
            "text": " s'il doit prendre ses comptes et ses mots de passe. Laissées décochées, le dongle garde les siens."
          }
        ],
        [
          {
            "text": "Appuyez sur "
          },
          {
            "bold": "Restaurer"
          },
          {
            "text": " et lisez la confirmation : les appareils, pièces, équipements, recettes, réglages et le réseau Zigbee sont remplacés par ceux du fichier."
          }
        ],
        [
          {
            "text": "Confirmez. Solite restaure, puis redémarre, et vous vous reconnectez."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Quand une restauration est refusée",
      "runs": [
        {
          "text": "Une restauration n'est acceptée que dans les 10 minutes après le branchement du dongle, pour vérifier que quelqu'un est près du dongle. Passé ce délai, Solite vous demande de le débrancher et de le rebrancher. Elle attend aussi que l'appairage soit fermé (180 secondes après la mise sous tension) : attendez sa fin."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Les mises à jour"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite cherche tout seul, chaque heure, une nouvelle version de lui-même et de ses recettes. Vous pouvez l'arrêter ou vérifier tout de suite sur "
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
            "text": "La version de Solite s'affiche dans un badge comme "
          },
          {
            "code": "v0.15.0"
          },
          {
            "text": ". Appuyez sur le bouton de vérification, ou "
          },
          {
            "bold": "Vérifier les mises à jour"
          },
          {
            "text": ", pour chercher tout de suite. Il dit « À jour » quand rien n'est plus récent."
          }
        ],
        [
          {
            "text": "Quand une version est disponible, un badge rouge avec son numéro apparaît, la barre du haut montre « 1 mise à jour disponible » et le menu un point rouge."
          }
        ],
        [
          {
            "text": "La case "
          },
          {
            "bold": "Vérifier chaque heure les nouvelles versions (logiciel et recettes)"
          },
          {
            "text": " active ou désactive la vérification toutes les heures."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Installer une mise à jour"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Appuyez sur le badge rouge avec la nouvelle version, puis lisez la confirmation. Un lien ouvre les notes de version."
          }
        ],
        [
          {
            "text": "Appuyez sur "
          },
          {
            "bold": "Mettre à jour"
          },
          {
            "text": ". Solite télécharge la nouvelle version, l'installe et redémarre, en une minute environ."
          }
        ],
        [
          {
            "text": "Un écran dit « Mise à jour en cours » et recharge la page tout seul. Reconnectez-vous."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Si la nouvelle version ne démarre pas, Solite revient tout seul à celle qu'il faisait tourner avant, et le badge montre l'ancienne version. La nouvelle version est vérifiée d'après une signature avant d'être installée."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sous "
        },
        {
          "bold": "Avancé"
        },
        {
          "text": ", vous pouvez aussi installer une mise à jour depuis un fichier ("
        },
        {
          "code": ".sup"
        },
        {
          "text": ") avec "
        },
        {
          "bold": "Installer depuis un fichier"
        },
        {
          "text": ", et changer l'adresse où Solite lit les versions. Les recettes se mettent à jour depuis "
        },
        {
          "bold": "Plugins"
        },
        {
          "text": ", avec "
        },
        {
          "bold": "Mettre à jour"
        },
        {
          "text": " sur la recette."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Sauvegardez avant un gros changement",
      "runs": [
        {
          "text": "Une mise à jour garde votre maison. Exportez tout de même une sauvegarde avant de mettre à jour, et gardez-la jusqu'à être sûr que tout va bien. Une version rare demande de déplacer une fois le dongle vers une nouvelle organisation de la mémoire par USB : ses notes de version le disent, et la page d'installation explique comment le faire sans perdre la maison (voir "
        },
        {
          "link": "Installer et réparer",
          "href": withBase("/fr/solite/guide/installer-et-reparer/")
        },
        {
          "text": ")."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Redémarrer"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sur la page "
        },
        {
          "bold": "Version"
        },
        {
          "text": ", la carte "
        },
        {
          "bold": "Redémarrer"
        },
        {
          "text": " a un bouton "
        },
        {
          "bold": "Redémarrer"
        },
        {
          "text": ". Solite demande confirmation, puis redémarre, de retour en une minute environ. Vous vous reconnectez."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Réinitialisation d'usine"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "En bas de la page "
        },
        {
          "bold": "Sauvegarde"
        },
        {
          "text": ", la carte "
        },
        {
          "bold": "Réinitialisation d'usine"
        },
        {
          "text": " efface les pièces, les appareils, les équipements, les recettes, les réglages, les courbes et le mot de passe. Appuyez sur "
        },
        {
          "bold": "Tout effacer"
        },
        {
          "text": " et confirmez. Solite affiche de nouveau son écran de premier démarrage, et vous créez un nouveau compte."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Le réseau Zigbee, les réglages Wi-Fi et l'appairage des appareils dans le réseau sont gardés : chaque appareil est appairé de nouveau quand il se signale. Le lien avec un Sowel est effacé. Comme une restauration, la réinitialisation n'est acceptée que dans les 10 minutes après le branchement du dongle."
        }
      ]
    }
  ]
};
