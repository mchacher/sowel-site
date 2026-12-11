// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/en-cas-de-souci/",
  "otherPath": "/en/solite/guide/troubleshooting/",
  "meta": {
    "title": "Solite en cas de souci | Sowel",
    "description": "Que faire quand le dongle ne répond pas, quand le Wi-Fi est perdu, quand un appareil reste muet, quand une recette ne fait rien, ce que veut dire le mode sûr, et quand utiliser la réparation de l'installateur."
  },
  "datePublished": "2026-12-10",
  "title": "En cas de souci",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "La plupart des problèmes avec Solite viennent du réseau, des 10 minutes qui suivent la mise sous tension, ou d'un appareil devenu muet. Les causes ci-dessous vont de la plus courante à la plus rare, et la dernière section traite de la réparation de la page d'installation."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Le dongle ne répond pas"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Vérifiez qu'il est alimenté, sur un port USB ou un chargeur USB qui fonctionne, et laissez-lui une minute après le branchement."
          }
        ],
        [
          {
            "text": "Vérifiez que votre téléphone ou votre ordinateur est sur le même réseau. Un réseau invité ne peut souvent pas atteindre les autres appareils de la maison."
          }
        ],
        [
          {
            "text": "Essayez "
          },
          {
            "code": "http://solite.local"
          },
          {
            "text": ". Si cela échoue, essayez le nom "
          },
          {
            "code": "solite-"
          },
          {
            "text": " suivi de six caractères, avec "
          },
          {
            "code": ".local"
          },
          {
            "text": " ou "
          },
          {
            "code": ".lan"
          },
          {
            "text": " derrière."
          }
        ],
        [
          {
            "text": "Cherchez ce nom dans la liste des appareils de votre box, et ouvrez l'adresse qu'elle donne. Cela marche même quand les noms ne marchent pas."
          }
        ],
        [
          {
            "text": "La page dit « Impossible de joindre Solite » ? Le dongle redémarre peut-être : attendez une minute, puis rechargez."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Toujours rien : débranchez le dongle et rebranchez-le, attendez deux minutes, et réessayez. S'il ne répond toujours pas, voyez « Quand utiliser la réparation » à la fin de cette page."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Vous avez changé de box ou de mot de passe Wi-Fi"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite continue d'essayer de rejoindre le réseau qu'il connaît, sans abandonner. S'il ne le rejoint pas dans les deux minutes après une mise sous tension, il ouvre son point d'accès "
        },
        {
          "code": "Solite-"
        },
        {
          "text": " suivi de six caractères, pendant le reste des 10 minutes après la mise sous tension. Donc : débranchez le dongle, rebranchez-le, attendez deux minutes, et refaites l'"
        },
        {
          "link": "étape 3 du démarrage rapide",
          "href": withBase("/fr/solite/guide/demarrage-rapide/")
        },
        {
          "text": " sur votre téléphone. Le point d'accès ne s'ouvre qu'après une mise sous tension, jamais après un redémarrage."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Si la page dit que le mot de passe est incorrect, que le réseau est introuvable ou qu'aucune adresse n'est venue, elle le dit avec ces mots. Seuls les réseaux 2,4 GHz sont listés."
          }
        ],
        [
          {
            "text": "Avec un câble, un dongle qui ne reçoit aucune adresse dans les 60 secondes d'un premier démarrage ouvre aussi le point d'accès. Un dongle sur câble dont le câble reste débranché 60 secondes redémarre tout seul sur le Wi-Fi, quand des réglages Wi-Fi sont enregistrés."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Solite vous demande de le débrancher"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Créer le premier compte, restaurer une sauvegarde et la réinitialisation d'usine ne sont acceptés que dans les 10 minutes après le branchement du dongle, pour que quelqu'un soit obligatoirement près du dongle. Quand on vous dit de débrancher le dongle et de le rebrancher, faites exactement cela, et réessayez dans les 10 minutes. Un redémarrage depuis l'interface ou une mise à jour ne compte pas : seule une vraie mise sous tension compte."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Un appareil reste muet"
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
            "bold": "Appareils"
          },
          {
            "text": " et lisez la colonne "
          },
          {
            "bold": "Vu le"
          },
          {
            "text": ". Un capteur sur pile ne parle parfois que quand il se passe quelque chose : une heure de silence n'est donc pas toujours un problème."
          }
        ],
        [
          {
            "text": "Vérifiez sa pile. Un capteur affiche une pile faible sur sa ligne dans la pièce."
          }
        ],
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
            "bold": "Ressources"
          },
          {
            "text": " et lisez la ligne Zigbee. « dernier message il y a 12 s » veut dire que la radio entend quelque chose. « aucun message depuis le démarrage » ou une ligne orange veut dire que la radio n'entend rien du tout : regardez le dongle et son alimentation."
          }
        ],
        [
          {
            "text": "Rapprochez l'appareil du dongle, ou d'un appareil Zigbee alimenté qui peut le relayer, et réessayez."
          }
        ],
        [
          {
            "text": "En dernier recours, remettez l'appareil en mode appairage avec l'appairage autorisé. Un appareil qui se signale de nouveau est montré de nouveau dans la liste."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Une recette ne fait rien"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Son interrupteur est-il allumé ? Une recette qui a perdu un équipement dont elle a besoin est désactivée, et son journal dit pourquoi (voir "
          },
          {
            "link": "Recettes et modes",
            "href": withBase("/fr/solite/guide/recettes-et-modes/")
          },
          {
            "text": ")."
          }
        ],
        [
          {
            "text": "Ouvrez son journal : il montre ce qu'elle a vu et ce qu'elle a fait."
          }
        ],
        [
          {
            "text": "Une recette de mouvement peut attendre la nuit (un seuil de luminosité) ou rester inactive le jour : vérifiez ses réglages."
          }
        ],
        [
          {
            "text": "Certains détecteurs de mouvement ne rapportent que « mouvement », et Solite compte la pièce comme vide environ 90 secondes après le dernier rapport. La lumière s'éteint ensuite après le délai de la recette."
          }
        ]
      ]
    },
    {
      "kind": "h2",
      "text": "Le mode sûr"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Un bandeau en haut de chaque page dit : « Mode sûr : Solite a redémarré trop souvent, ses automatisations sont donc arrêtées. L'interface et les mises à jour fonctionnent toujours, et Solite réessaie de lui-même. Le redémarrer ou installer une mise à jour y met aussi fin. » Le dongle a redémarré trois fois en une heure, ou six fois en un jour, alors Solite a arrêté la partie qui fait tourner votre maison (la radio, les recettes) pour garder l'accès ouvert. Vous pouvez toujours vous connecter, lire les pages et installer une mise à jour. Les ordres et les changements sont refusés pour l'instant."
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Pour en sortir"
          },
          {
            "text": " : redémarrez le dongle depuis "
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
            "bold": "Redémarrer"
          },
          {
            "text": ", ou débranchez-le et rebranchez-le, ou installez une mise à jour. Solite réessaie aussi tout seul après une heure, puis quatre heures, puis chaque jour."
          }
        ],
        [
          {
            "text": "Pour comprendre pourquoi"
          },
          {
            "text": " : la carte "
          },
          {
            "bold": "Santé"
          },
          {
            "text": " de la page "
          },
          {
            "bold": "Ressources"
          },
          {
            "text": " donne le dernier incident, comme un plantage, une baisse de tension, ou la radio devenue muette. Une baisse de tension pointe vers l'alimentation ou le câble : essayez un autre chargeur USB."
          }
        ],
        [
          {
            "text": "Si le bandeau dit que la maison n'est pas chargée, le dongle n'a pas pu lire ses fichiers : voyez la réparation ci-dessous."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "En mode sûr, une restauration de sauvegarde et une réinitialisation d'usine sont refusées, parce qu'elles demandent une mise sous tension. Débranchez et rebranchez d'abord le dongle."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Quand utiliser la réparation"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Utilisez « Réparer, en gardant la maison » sur la "
        },
        {
          "link": "page d'installation",
          "href": withBase("/fr/solite/installer/")
        },
        {
          "text": " quand le dongle ne répond plus du tout et que les étapes ci-dessus n'ont pas aidé, quand une mise à jour l'a rendu inutilisable, ou quand le mode sûr revient sans cesse. Elle écrit de nouveau Solite et garde votre maison. Le détail, et les cas où la réparation est refusée, sont dans "
        },
        {
          "link": "Installer et réparer",
          "href": withBase("/fr/solite/guide/installer-et-reparer/")
        },
        {
          "text": ". Appuyez sur « Réparer » et laissez cochée « Enregistrer une copie d'abord » : cela coûte une minute."
        }
      ]
    }
  ]
};
