// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/installer-et-reparer/",
  "otherPath": "/en/solite/guide/install-and-repair/",
  "meta": {
    "title": "Installer et réparer Solite | Sowel",
    "description": "Installer Solite sur un Sonoff Dongle Max depuis votre navigateur, garder d'abord une copie du dongle, réparer un boîtier qui ne répond plus sans perdre la maison, ou remettre une copie."
  },
  "datePublished": "2026-12-10",
  "title": "Installer et réparer Solite",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "La "
        },
        {
          "link": "page d'installation",
          "href": withBase("/fr/solite/installer/")
        },
        {
          "text": " met Solite sur un Sonoff Dongle Max depuis votre navigateur, par USB, et répare un dongle qui ne répond plus. Elle garde une copie de ce que contient le dongle avant d'écrire quoi que ce soit. Vous ne tapez aucune commande."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Ce qu'il vous faut"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Un ordinateur avec Chrome, Edge ou Opera."
          },
          {
            "text": " Firefox, Safari et les téléphones ne savent pas parler au dongle de cette façon."
          }
        ],
        [
          {
            "text": "Un câble USB qui transporte des données"
          },
          {
            "text": ", et le dongle."
          }
        ],
        [
          {
            "text": "Quelques minutes"
          },
          {
            "text": ", et rien d'autre en cours sur le dongle : ne le débranchez pas pendant que la page écrit."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Connecter le dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Branchez le dongle sur votre ordinateur, ouvrez la page d'installation et appuyez sur « Connecter le dongle ». Votre navigateur montre une liste : choisissez-y le dongle. La page ne se connecte pas avant que vous ayez choisi."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Si le dongle ne répond pas",
      "runs": [
        {
          "text": "S'il n'y a pas de dongle dans la liste, ou si la page dit « Le dongle n'a pas répondu. », débranchez-le, maintenez son bouton, rebranchez le câble, relâchez le bouton et réessayez."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/fr/solite/guide/installer.webp"),
        "alt": "La page d'installation avant la connexion du dongle : ce qu'il vous faut, puis l'étape 1, Connecter le dongle, avec son bouton.",
        "width": 1280,
        "height": 1070
      },
      "caption": "La page d'installation au départ : appuyez sur « Connecter le dongle »."
    },
    {
      "kind": "h2",
      "text": "Vérifier le dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une fois connectée, la page montre une étape « Ce qui est branché », avec neuf lignes : Puce, Révision, Adresse MAC (le numéro de série du dongle sur un réseau), Mémoire flash (la taille de sa mémoire), Démarrage sécurisé et Chiffrement flash (tous deux doivent être désactivés), Fait tourner, Emplacement (l'emplacement de firmware d'où il démarre, ota_0 ou ota_1) et Verdict. « Fait tourner » dit l'une de trois choses : « Solite » et sa version, « Un autre firmware », ou « Vide ». La dernière ligne dit « Ce dongle convient à Solite. » ou qu'il ne convient pas."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Quand le dongle ne convient pas, la page dit « Ce dongle ne convient pas à Solite, donc rien n'y est écrit : » suivi des raisons, qui sont celles-ci :"
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Raison",
        "Signification"
      ],
      "rows": [
        [
          [
            {
              "text": "Ce n'est pas un ESP32"
            }
          ],
          [
            {
              "text": "Ce n'est pas un Sonoff Dongle Max."
            }
          ]
        ],
        [
          [
            {
              "text": "La révision de sa puce est antérieure à 3"
            }
          ],
          [
            {
              "text": "Une puce plus ancienne, sur laquelle Solite ne tourne pas."
            }
          ]
        ],
        [
          [
            {
              "text": "Sa mémoire flash n'est pas de 16 Mo"
            }
          ],
          [
            {
              "text": "La mémoire n'est pas celle du Dongle Max."
            }
          ]
        ],
        [
          [
            {
              "text": "Le démarrage sécurisé est actif"
            }
          ],
          [
            {
              "text": "Le dongle ne démarre que des firmwares signés. La page n'y touche jamais."
            }
          ]
        ],
        [
          [
            {
              "text": "Le chiffrement de la flash est actif"
            }
          ],
          [
            {
              "text": "La mémoire du dongle est chiffrée. La page n'y touche jamais."
            }
          ]
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Garder une copie"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "L'étape suivante est « Garder une copie ». Une copie, ce sont les 16 Mo entiers du dongle dans un fichier. Appuyez sur « Enregistrer une copie (16 Mo) » : votre navigateur ouvre une fenêtre d'enregistrement avec un nom comme "
        },
        {
          "code": "dongle-<MAC>-<date>-<heure>.bin"
        },
        {
          "text": ". Choisissez où mettre le fichier, puis la page lit la mémoire, vérifie la lecture avec la somme de contrôle du dongle lui-même, écrit le fichier et dit « Copie enregistrée sous le nom ... ». C'est votre chemin de retour vers ce que le dongle faisait avant, son firmware d'origine compris. Gardez ce fichier privé : il peut contenir votre mot de passe Wi-Fi et vos comptes."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La copie ne compte que lorsque le fichier est enregistré sur votre disque : si vous annulez la fenêtre, rien n'est compté et vous pouvez appuyer à nouveau sur le bouton. Elle ne vaut que pour cette connexion, et ne vaut plus après la prochaine écriture sur le dongle ou quand vous vous reconnectez."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Installer Solite"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Dans l'étape « Que faire », le volet « Installer Solite » est pour un dongle qui ne fait pas encore tourner Solite. Son bouton reste éteint tant que vous n'avez pas enregistré une copie du dongle tel qu'il est maintenant. Aucune case ne permet de s'en passer : un dongle qui semble vide peut être un dongle Solite dont l'écriture a été coupée, avec sa maison encore dedans."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Appuyez sur « Installer Solite ». La page efface toute la mémoire flash et écrit la version actuelle de Solite, puis vérifie ce qu'elle a écrit et redémarre le dongle. Au-dessus des étapes, la page dit « L'image de Solite ... est vérifiée. » quand elle a vérifié dans votre navigateur que le fichier de la version est bien celui attendu ; sans cette ligne, toute écriture est désactivée. Une barre de progression montre l'étape (« Effacement de la mémoire flash », « Écriture », « Vérification », « Redémarrage du dongle ») et le pourcentage. Ne fermez pas l'onglet et ne débranchez pas le dongle."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Solite remplace le firmware d'origine",
      "runs": [
        {
          "text": "Le firmware d'origine du dongle disparaît une fois Solite écrit. La copie est le seul moyen de le retrouver, avec « Remettre une copie » plus bas."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Quand c'est terminé, la page dit « Solite ... est sur le dongle ». Débranchez le dongle et branchez-le là où il vivra : il ouvre son propre point d'accès Wi-Fi, ou prend un câble réseau. Continuez avec l'"
        },
        {
          "link": "étape 2 du démarrage rapide",
          "href": withBase("/fr/solite/guide/demarrage-rapide/")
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
          "text": "Si vous avez seulement connecté le dongle pour le regarder, appuyez sur « Déconnecter et redémarrer le dongle » dans l'étape « Ce qui est branché » : la page redémarre alors le dongle sur Solite, et vous pouvez le débrancher. Fermer la page ou perdre la connexion fait la même chose."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Réparer en gardant la maison"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sur un dongle qui fait tourner Solite, la page propose « Réparer, en gardant la maison », pour un dongle qui ne répond plus sur votre réseau. Appuyez sur « Réparer » : la page réécrit la version et garde vos pièces, appareils, recettes, comptes, le Wi-Fi et le réseau Zigbee. Elle redémarre le dongle et dit « Solite ... est réécrit » : ses pages reviennent en moins d'une minute."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La case « Enregistrer une copie d'abord » est cochée par défaut : la page ouvre alors la fenêtre d'enregistrement et enregistre une copie avant d'écrire. Vous pouvez la décocher, car une réparation garde la maison, mais une copie coûte une minute et vous donne un chemin de retour."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Quand la réparation est refusée"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La réparation n'est permise que si la mémoire du dongle est organisée comme celle de la version. Un boîtier installé avant que Solite passe aux emplacements de 5 Mo a une organisation plus ancienne, et la page refuse de garder sa maison. Elle dit alors « La disposition de ce dongle est plus ancienne que celle de cette version, donc sa maison ne peut pas être gardée ici. » puis donne la marche à suivre :"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Si le boîtier répond encore, ouvrez ses pages et exportez une sauvegarde : "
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
            "text": ", "
          },
          {
            "bold": "Exporter"
          },
          {
            "text": " (voir "
          },
          {
            "link": "Sauvegarde et mises à jour",
            "href": withBase("/fr/solite/guide/sauvegarde-et-mises-a-jour/")
          },
          {
            "text": ")."
          }
        ],
        [
          {
            "text": "Enregistrez une copie sur la page d'installation."
          }
        ],
        [
          {
            "text": "Appuyez sur « Réinstaller » sur la page d'installation."
          }
        ],
        [
          {
            "text": "Dans le nouveau boîtier, créez le compte, puis restaurez votre sauvegarde sur la page Sauvegarde."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Réinstaller en effaçant la maison"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sur un dongle qui fait tourner Solite, le volet « Réinstaller, en effaçant la maison » efface toute la mémoire flash, la maison comprise, et installe la version comme sur un dongle neuf. Son bouton « Réinstaller » reste éteint tant qu'une copie n'est pas enregistrée et que vous n'avez pas coché « Je comprends que cela efface les pièces, appareils, recettes, comptes et le réseau Zigbee ». Chaque appareil doit être appairé de nouveau."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Remettre une copie"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Pour revenir à un état que vous avez enregistré, utilisez le volet « Remettre une copie », toujours présent. Il demande aussi une copie du dongle tel qu'il est maintenant, enregistrée d'abord par la fenêtre d'enregistrement, car il écrase tout. Cette copie n'est pas celle que vous remettez : le nom du fichier porte l'heure, elle ne remplace donc pas votre bonne copie. Dans « Fichier de copie », choisissez la copie à remettre, puis appuyez sur « Remettre la copie ». Le fichier doit faire exactement 16 Mo (16 777 216 octets) : la page dit « Ce fichier n'est pas une copie de 16 Mo. » pour toute autre taille. Le nom du fichier porte l'adresse MAC du dongle d'où il vient. Si c'est celle d'un autre dongle, la page vous demande de cocher « Cette copie porte le nom d'un autre dongle (...). Je veux l'écrire sur celui-ci. » Elle écrit alors toute la mémoire flash, la vérifie et redémarre le dongle."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "La méthode par terminal"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Si vous ne pouvez pas utiliser Chrome, Edge ou Opera, un dongle qui n'a jamais fait tourner Solite peut être flashé depuis un terminal. Téléchargez "
        },
        {
          "code": "solite-<version>-flash.bin"
        },
        {
          "text": " et "
        },
        {
          "code": "SHA256SUMS"
        },
        {
          "text": " sur la "
        },
        {
          "link": "page des versions de Solite",
          "href": "https://github.com/mchacher/solite/releases"
        },
        {
          "text": ", vérifiez le fichier avec "
        },
        {
          "code": "SHA256SUMS"
        },
        {
          "text": ", effacez la mémoire du dongle avec "
        },
        {
          "code": "esptool"
        },
        {
          "text": " ("
        },
        {
          "code": "erase_flash"
        },
        {
          "text": "), puis écrivez l'image à l'adresse "
        },
        {
          "code": "0x0"
        },
        {
          "text": " ("
        },
        {
          "code": "write_flash 0x0 solite-<version>-flash.bin"
        },
        {
          "text": "). Les commandes exactes sont dans le "
        },
        {
          "link": "README de Solite",
          "href": "https://github.com/mchacher/solite#install-from-a-release"
        },
        {
          "text": ", sous « Install from a release »."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "Jamais sur un boîtier qui fait déjà tourner Solite",
      "runs": [
        {
          "text": "Écrire l'image de cette façon, sans les précautions de la réparation, ferait perdre la maison. Un boîtier qui fait déjà tourner Solite et répond encore se met à jour depuis ses propres pages, voir "
        },
        {
          "link": "Sauvegarde et mises à jour",
          "href": withBase("/fr/solite/guide/sauvegarde-et-mises-a-jour/")
        },
        {
          "text": "."
        }
      ]
    }
  ]
};
