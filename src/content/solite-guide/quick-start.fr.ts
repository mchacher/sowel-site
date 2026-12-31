// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/demarrage-rapide/",
  "otherPath": "/en/solite/guide/quick-start/",
  "meta": {
    "title": "Démarrage rapide de Solite | Sowel",
    "description": "D'un dongle Sonoff Dongle Max dans sa boîte à une première automatisation qui tourne toute seule, en vingt minutes environ, sans aucune commande à taper."
  },
  "datePublished": "2026-12-10",
  "title": "Démarrage rapide de Solite",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "duration": "environ 20 minutes",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Cette page vous mène d'un dongle Sonoff Dongle Max dans sa boîte à une première automatisation qui tourne toute seule : une lumière qui s'allume quand quelqu'un entre. Comptez environ 20 minutes. Vous cliquez, vous ne tapez aucune commande."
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
            "text": "Un Sonoff Dongle Max"
          },
          {
            "text": ", environ 43 $ (prix de la boutique Sonoff, décembre 2026). C'est un petit boîtier que l'on branche sur un chargeur USB ou un câble réseau, avec dedans la radio Zigbee et le petit ordinateur sur lequel tourne Solite."
          }
        ],
        [
          {
            "text": "Un ordinateur avec Chrome, Edge ou Opera"
          },
          {
            "text": ", et un câble USB qui transporte des données (certains câbles de charge n'en transportent pas)."
          }
        ],
        [
          {
            "text": "Un accès à votre réseau"
          },
          {
            "text": " : votre Wi-Fi à la maison (en 2,4 GHz), ou un câble réseau depuis votre box."
          }
        ],
        [
          {
            "text": "Un téléphone ou un ordinateur sur ce réseau"
          },
          {
            "text": ", pour ouvrir Solite une fois installé."
          }
        ],
        [
          {
            "text": "Un ou deux appareils Zigbee"
          },
          {
            "text": " pour commencer. Un détecteur de mouvement et une lampe sur un relais font un bon début. Solite fonctionne tel quel avec 18 appareils, listés dans "
          },
          {
            "link": "Appareils et pièces",
            "href": withBase("/fr/solite/guide/appareils-et-pieces/")
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Écrit pour Solite 0.15.0",
      "runs": [
        {
          "text": "Les écrans et les noms de boutons ci-dessous sont ceux de la version 0.15.0, en anglais et en français. La première fois que vous ajoutez une recette, le dongle la télécharge depuis le catalogue de recettes : votre réseau doit alors accéder à internet."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 1. Installer Solite depuis votre navigateur"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Branchez le dongle sur votre ordinateur et ouvrez la "
        },
        {
          "link": "page d'installation",
          "href": withBase("/fr/solite/installer/")
        },
        {
          "text": " dans Chrome, Edge ou Opera. Appuyez sur « Connecter le dongle » et choisissez le dongle dans la liste. La page montre ce qui est branché. Appuyez sur « Enregistrer une copie (16 Mo) » et choisissez où mettre le fichier : vous avez toujours besoin de cette copie avant « Installer Solite ». Appuyez ensuite sur « Installer Solite ». Comptez environ cinq minutes. Chaque étape est expliquée dans "
        },
        {
          "link": "Installer et réparer",
          "href": withBase("/fr/solite/guide/installer-et-reparer/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Firefox et Safari ne le peuvent pas",
      "runs": [
        {
          "text": "La page d'installation parle au dongle par l'accès série USB du navigateur, que seuls Chrome, Edge et Opera offrent sur un ordinateur. Sans l'un d'eux, la méthode par terminal est décrite dans "
        },
        {
          "link": "Installer et réparer",
          "href": withBase("/fr/solite/guide/installer-et-reparer/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 2. Placer le dongle là où il vivra"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Débranchez le dongle de votre ordinateur et branchez-le là où il travaillera, sur un port USB ou un chargeur USB. Solite démarre tout seul. La suite dépend de la façon dont vous le connectez :"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "Avec un câble réseau"
          },
          {
            "text": " branché sur votre box avant la mise sous tension, Solite utilise le câble. Passez à l'étape 4."
          }
        ],
        [
          {
            "bold": "Sans câble"
          },
          {
            "text": ", Solite utilise le Wi-Fi, et vous lui donnez votre réseau à l'étape 3."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "warn",
      "title": "Vous avez 10 minutes",
      "runs": [
        {
          "text": "Solite ne vous laisse lui donner un réseau et créer son compte que dans les 10 minutes qui suivent la mise sous tension. Si le temps passe, débranchez le dongle, rebranchez-le et continuez."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 3. Lui donner votre Wi-Fi (à passer avec un câble)"
    },
    {
      "kind": "items",
      "ordered": true,
      "items": [
        [
          {
            "text": "Sur votre téléphone, ouvrez la liste des réseaux Wi-Fi et rejoignez le réseau ouvert nommé "
          },
          {
            "code": "Solite-"
          },
          {
            "text": " suivi de six lettres ou chiffres, par exemple "
          },
          {
            "code": "Solite-ab12cd"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Une page intitulée « Connectez votre Solite au Wi-Fi » s'ouvre toute seule. Sinon, ouvrez "
          },
          {
            "code": "http://172.31.255.1/wifi.html"
          },
          {
            "text": " dans le navigateur de votre téléphone."
          }
        ],
        [
          {
            "text": "Choisissez votre réseau dans la liste. Seuls les réseaux 2,4 GHz sont affichés. Saisissez son mot de passe et appuyez sur "
          },
          {
            "bold": "Se connecter"
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Quand la page indique que Solite est connecté, remettez votre téléphone sur votre Wi-Fi, puis appuyez sur "
          },
          {
            "bold": "Ouvrir Solite"
          },
          {
            "text": "."
          }
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "note",
      "title": "Le point d'accès est ouvert",
      "runs": [
        {
          "text": "Ce point d'accès n'a pas de mot de passe : faites cette étape chez vous. Il se ferme tout seul deux minutes après que Solite a rejoint votre réseau, ou au bout de 10 minutes."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 4. Ouvrir Solite et créer votre compte"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Sur un téléphone ou un ordinateur de votre réseau, ouvrez "
        },
        {
          "code": "http://solite.local"
        },
        {
          "text": ". Si la page que vous venez d'utiliser a montré une autre adresse ou un nom comme "
        },
        {
          "code": "solite-ab12cd"
        },
        {
          "text": ", utilisez-la."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite vous demande de créer le premier compte administrateur : un identifiant, un nom affiché et un mot de passe d'au moins 8 caractères, saisi deux fois. Il n'existe pas de mot de passe par défaut. Appuyez sur "
        },
        {
          "bold": "Créer le compte"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Si la page ne s'ouvre pas",
      "runs": [
        {
          "text": "Cherchez dans la liste des appareils de votre box un appareil nommé "
        },
        {
          "code": "solite-"
        },
        {
          "text": " suivi de six caractères, et ouvrez son adresse. Si Solite vous demande de le débrancher et de le rebrancher avant de réessayer dans les 10 minutes, le délai est passé : faites exactement cela."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 5. Créer votre première pièce"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite appelle une pièce une zone. Ouvrez "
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
          "text": ", appuyez sur "
        },
        {
          "bold": "Ajouter une zone"
        },
        {
          "text": " et donnez-lui le nom de l'endroit de vos premiers appareils, par exemple Garage."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 6. Autoriser l'appairage"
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
          "bold": "Appareils"
        },
        {
          "text": ", et appuyez sur "
        },
        {
          "bold": "Autoriser l'appairage"
        },
        {
          "text": ". L'appairage reste ouvert 180 secondes, avec un compte à rebours et un bouton "
        },
        {
          "bold": "Arrêter"
        },
        {
          "text": ". Mettez maintenant votre appareil en mode appairage : pour la plupart, maintenez son bouton quelques secondes jusqu'à ce que son voyant clignote. La notice de votre appareil dit comment faire."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/fr/solite/guide/pairing.webp"),
        "alt": "La page Appareils avec l'appairage autorisé : trois appareils trouvés, chacun marqué Nouveau avec un bouton Configurer.",
        "width": 1200,
        "height": 760
      },
      "caption": "L'appairage est ouvert : chaque appareil qui rejoint apparaît avec la marque Nouveau et un bouton Configurer."
    },
    {
      "kind": "h2",
      "text": "Étape 7. Configurer chaque appareil"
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
          "text": " sur un appareil qui vient d'apparaître. Solite le lit et propose un équipement : le genre d'objet qu'il est (une lumière, un capteur, une prise...), avec ses données déjà reliées. Un relais ou une prise est proposé comme « Prise ou relais » : s'il commande votre lampe, choisissez « Lumière (marche/arrêt) » dans la liste Type, sinon les recettes de lumière de l'étape 8 ne le verront pas. Vérifiez le nom, choisissez la pièce que vous avez créée et appuyez sur "
        },
        {
          "bold": "Créer l'équipement"
        },
        {
          "text": ". Faites de même pour votre deuxième appareil."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Étape 8. Accepter une recette"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une recette est une automatisation toute faite. Une fois l'équipement créé, la même fenêtre liste les automatisations qui conviennent à la pièce, avec un bouton "
        },
        {
          "bold": "Ajouter"
        },
        {
          "text": " en face de chacune. Avec un détecteur de mouvement et une lumière dans la pièce, une recette comme Lumière sur mouvement peut y figurer. Appuyez sur "
        },
        {
          "bold": "Ajouter"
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
          "text": "Vous pouvez aussi ajouter une recette à la main. Ouvrez la pièce dans le menu de gauche, trouvez le bloc "
        },
        {
          "bold": "Recettes"
        },
        {
          "text": " dans le panneau "
        },
        {
          "bold": "Comportements"
        },
        {
          "text": " et appuyez sur "
        },
        {
          "bold": "+"
        },
        {
          "text": ". Choisissez Lumière sur mouvement, cochez votre lumière, gardez le délai de 10 minutes et appuyez sur "
        },
        {
          "bold": "Créer"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/fr/solite/guide/recipe-form.webp"),
        "alt": "Le formulaire de la recette Lumière sur mouvement : la lumière du garage cochée, un délai de 10 minutes et un bouton Créer.",
        "width": 1200,
        "height": 760
      },
      "caption": "Lumière sur mouvement demande les lumières à piloter et le délai sans mouvement avant de les éteindre."
    },
    {
      "kind": "h2",
      "text": "Étape 9. Vérifier que ça tourne"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "La recette apparaît maintenant dans la pièce, avec un interrupteur allumé. Passez devant le détecteur : la lumière s'allume. Partez : elle s'éteint après le délai, 10 minutes sauf si vous l'avez changé. Appuyez sur le nom de la recette pour lire son journal, une ligne pour chaque chose qu'elle a faite."
        }
      ]
    },
    {
      "kind": "shot",
      "image": {
        "src": withBase("/img/fr/solite/guide/room.webp"),
        "alt": "La pièce Garage : une lumière et un détecteur de mouvement, et la recette Lumière sur mouvement active, son interrupteur allumé.",
        "width": 1200,
        "height": 760
      },
      "caption": "La pièce montre ses équipements à gauche et ses recettes actives à droite."
    },
    {
      "kind": "h2",
      "text": "Étape 10. Faire une sauvegarde"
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
          "bold": "Sauvegarde"
        },
        {
          "text": ". Choisissez un mot de passe de 8 à 128 caractères, saisissez-le deux fois et appuyez sur "
        },
        {
          "bold": "Exporter"
        },
        {
          "text": ". Le fichier se termine par "
        },
        {
          "code": ".slb"
        },
        {
          "text": ". Gardez-le, avec le mot de passe, loin du dongle : sans le mot de passe, le fichier ne peut pas être restauré. "
        },
        {
          "link": "Sauvegarde et mises à jour",
          "href": withBase("/fr/solite/guide/sauvegarde-et-mises-a-jour/")
        },
        {
          "text": " explique ce que contient le fichier et comment le remettre."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Pour aller plus loin"
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "text": "Plus d'appareils, plus de pièces, et les appareils qui fonctionnent tels quels : "
          },
          {
            "link": "Appareils et pièces",
            "href": withBase("/fr/solite/guide/appareils-et-pieces/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Les huit recettes et les modes : "
          },
          {
            "link": "Recettes et modes",
            "href": withBase("/fr/solite/guide/recettes-et-modes/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Vous avez déjà un Sowel ? "
          },
          {
            "link": "Solite avec Sowel",
            "href": withBase("/fr/solite/guide/avec-sowel/")
          },
          {
            "text": "."
          }
        ],
        [
          {
            "text": "Quelque chose ne marche pas : "
          },
          {
            "link": "En cas de souci",
            "href": withBase("/fr/solite/guide/en-cas-de-souci/")
          },
          {
            "text": "."
          }
        ]
      ]
    }
  ]
};
