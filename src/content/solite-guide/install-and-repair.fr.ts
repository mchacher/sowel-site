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
            "bold": "Un ordinateur avec Chrome, Edge ou Opera."
          },
          {
            "text": " Firefox, Safari et les téléphones ne savent pas parler au dongle de cette façon."
          }
        ],
        [
          {
            "bold": "Un câble USB qui transporte des données"
          },
          {
            "text": ", et le dongle."
          }
        ],
        [
          {
            "bold": "Quelques minutes"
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
          "text": "Branchez le dongle sur votre ordinateur, ouvrez la page d'installation et appuyez sur le bouton qui le connecte. Votre navigateur demande quel appareil utiliser : choisissez le dongle. La page se connecte ensuite toute seule."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Si le dongle ne répond pas",
      "runs": [
        {
          "text": "Le dongle entre en général tout seul dans son mode de téléchargement. Si la page ne l'atteint pas, débranchez le câble, maintenez le bouton du dongle enfoncé et rebranchez le câble sans le relâcher."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Ce que la page vous dit"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une fois connectée, la page montre ce qu'est le dongle : sa puce et la révision de la puce, son adresse MAC (son numéro de série sur un réseau), la taille de sa mémoire flash, et ce qu'il fait tourner maintenant. Elle dit si le dongle convient à Solite. Ce qu'il fait tourner est l'une de trois choses : Solite et sa version, un autre firmware, ou rien du tout (vide)."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page refuse d'écrire, en disant pourquoi, quand le dongle n'en est pas un sur lequel Solite peut tourner :"
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Raison",
        "Ce que cela veut dire"
      ],
      "rows": [
        [
          [
            {
              "text": "La puce n'est pas un ESP32"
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
              "text": "La révision de la puce est inférieure à 3"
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
              "text": "La flash ne fait pas 16 Mo"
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
      "text": "Garder une copie du dongle"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La copie est un fichier de toute la mémoire du dongle, 16 Mo. La page la lit, vérifie la lecture avec la somme de contrôle du dongle lui-même, et propose le fichier au téléchargement sous un nom comme "
        },
        {
          "code": "dongle-<MAC>-<date>.bin"
        },
        {
          "text": ". Enregistrez-le : c'est votre chemin de retour vers ce que le dongle faisait avant, son firmware d'origine compris."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page garde la copie en mémoire pour cette visite seulement. Fermer l'onglet l'oublie : enregistrez donc d'abord le fichier."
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
          "text": "C'est pour un dongle qui ne fait pas encore tourner Solite. La page exige d'abord une copie. Si le dongle est vide ou fait tourner un autre firmware, vous pouvez à la place cocher la case « I do not need a way back to this firmware » (je n'ai pas besoin de revenir à ce firmware)."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page efface alors toute la mémoire du dongle, écrit la version actuelle de Solite, vérifie ce qu'elle a écrit et redémarre le dongle. Avant d'écrire, elle vérifie dans votre navigateur que le fichier de la version est bien celui attendu. Une barre de progression montre l'étape et le pourcentage. Ne fermez pas l'onglet et ne débranchez pas le dongle."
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
          "text": "Quand c'est terminé, la page dit la suite : le dongle ouvre son point d'accès Wi-Fi, ou utilise un câble réseau. Continuez avec l'"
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
      "kind": "h2",
      "text": "Réparer en gardant la maison"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Utilisez ceci sur un dongle qui fait tourner Solite mais ne répond plus sur votre réseau. La page écrit de nouveau la version et garde votre maison : pièces, appareils, recettes, comptes, réglages Wi-Fi et réseau Zigbee. Elle redémarre le dongle à la fin."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La page propose d'abord une copie, cochée par défaut. Vous pouvez la décocher, mais une copie coûte une minute et vous donne un chemin de retour."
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
          "text": "La réparation n'est permise que si la mémoire du dongle est organisée comme celle de la version. Un boîtier installé avant que Solite passe aux emplacements de 5 Mo a une organisation plus ancienne, et la page refuse de garder sa maison. Elle indique alors la marche à suivre :"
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
            "text": "Faites la copie du dongle sur la page d'installation."
          }
        ],
        [
          {
            "text": "Installez Solite sur la page d'installation."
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
          "text": "Sur un dongle qui fait tourner Solite, cela efface toute la mémoire et installe la version comme sur un dongle neuf. La page ne le propose qu'après une copie et une confirmation qui nomme ce qui est perdu : les pièces, les appareils, les recettes, les comptes et le réseau Zigbee. Chaque appareil doit être appairé de nouveau."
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
          "text": "Pour revenir à un état que vous avez enregistré, choisissez un fichier de copie. Il doit faire exactement 16 Mo (16 777 216 octets) : la page refuse tout autre fichier. Le nom du fichier porte l'adresse MAC du dongle d'où il vient. Si ce n'est pas le dongle que vous avez connecté, la page le dit et vous demande de confirmer. Elle écrit alors toute la mémoire, la vérifie et redémarre le dongle."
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
