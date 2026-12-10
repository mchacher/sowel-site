// The Solite guide (spec 008). Generated from the reviewed draft; edit the text here from now on.
import type { Article } from "../articles/types.ts";
import { withBase } from "../../lib/url.ts";

export const fr: Article = {
  "lang": "fr",
  "type": "guide",
  "path": "/fr/solite/guide/au-quotidien/",
  "otherPath": "/en/solite/guide/everyday/",
  "meta": {
    "title": "Solite au quotidien | Sowel",
    "description": "Le tableau de bord, les comptes de votre foyer, la langue et le thème, le nom et la position de la maison, et comment lire la page Ressources, dont la fraîcheur de la radio."
  },
  "datePublished": "2026-12-10",
  "title": "Solite au quotidien",
  "byline": "Marc Chachereau, créateur de Sowel.",
  "blocks": [
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une fois vos appareils et vos recettes en place, Solite se débrouille presque seul. Cette page couvre ce que vous utilisez chaque jour : le tableau de bord, les comptes, la langue, les réglages de la maison, et la page qui vous dit si le dongle est en bonne forme."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Le tableau de bord"
    },
    {
      "kind": "p",
      "runs": [
        {
          "bold": "Accueil"
        },
        {
          "text": " (nommé "
        },
        {
          "bold": "Dashboard"
        },
        {
          "text": " en anglais) est la première entrée du menu. C'est une grille de tuiles, deux colonnes sur un téléphone et jusqu'à quatre sur un grand écran. Une tuile est un équipement ou toute une pièce, et elle se commande depuis la tuile : une lumière s'allume ou s'éteint d'un toucher, un volet s'ouvre, s'arrête et se ferme, un thermostat a sa consigne, un capteur montre ses valeurs. Une recette qui pilote un équipement affiche son mode sur la tuile."
        }
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Un administrateur l'organise : appuyez sur "
        },
        {
          "bold": "Modifier"
        },
        {
          "text": ", faites glisser les tuiles pour les réordonner, renommez-en une, changez son icône ou retirez-la. "
        },
        {
          "bold": "Ajouter un widget"
        },
        {
          "text": " ajoute un équipement ou une pièce. Appuyez sur "
        },
        {
          "bold": "Terminé"
        },
        {
          "text": " quand vous avez fini. Un titre ouvre la page de l'équipement."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Les comptes"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Le premier compte est l'administrateur. "
        },
        {
          "bold": "Administration"
        },
        {
          "text": ", "
        },
        {
          "bold": "Utilisateurs"
        },
        {
          "text": " en crée d'autres : un identifiant, un nom affiché, un mot de passe d'au moins 8 caractères et un rôle. Solite garde jusqu'à huit comptes au total."
        }
      ]
    },
    {
      "kind": "table",
      "head": [
        "Rôle",
        "Ce que la personne peut faire"
      ],
      "rows": [
        [
          [
            {
              "bold": "Administrateur"
            }
          ],
          [
            {
              "text": "Tout : appareils, pièces, équipements, recettes, modes, comptes, sauvegarde, mises à jour."
            }
          ]
        ],
        [
          [
            {
              "bold": "Standard"
            }
          ],
          [
            {
              "text": "Utilise la maison : commande les lumières et les volets, active et désactive les modes, utilise les actions des recettes, change sa propre langue et son mot de passe. Ne peut pas changer la façon dont la maison est construite."
            }
          ]
        ]
      ]
    },
    {
      "kind": "callout",
      "tone": "tip",
      "title": "Un mot de passe oublié",
      "runs": [
        {
          "text": "Un administrateur supprime le compte et le recrée. Le premier compte ne peut pas être supprimé : gardez son mot de passe en lieu sûr."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Langue et thème"
    },
    {
      "kind": "p",
      "runs": [
        {
          "bold": "Mon compte"
        },
        {
          "text": " a deux onglets. "
        },
        {
          "bold": "Profil"
        },
        {
          "text": " contient votre nom affiché et vos préférences : la langue, English ou Français, et le thème, Clair, Système ou Sombre. La langue suit votre compte, sur tous les navigateurs. "
        },
        {
          "bold": "Sécurité"
        },
        {
          "text": " change votre mot de passe."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Le nom et la position de la maison"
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
          "bold": "Logement"
        },
        {
          "text": " (nommé "
        },
        {
          "bold": "Property"
        },
        {
          "text": " en anglais) contient le nom de la maison, sa latitude et sa longitude, des décalages pour le lever et le coucher du soleil, et le fuseau horaire. Avec une position, Solite connaît le lever et le coucher du soleil, que les recettes utilisent, et les montre dans la barre du haut. Sans position, la barre du haut dit « Définir la position »."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Comment le dongle est connecté"
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Solite utilise un seul lien réseau à la fois. Si un câble est branché au démarrage, il utilise Ethernet. Sinon il utilise le Wi-Fi. Il décide une fois, au démarrage. Si le câble reste débranché 60 secondes d'affilée et que des réglages Wi-Fi sont enregistrés, Solite redémarre tout seul sur le Wi-Fi. Pour changer de réseau Wi-Fi, voir "
        },
        {
          "link": "En cas de souci",
          "href": withBase("/fr/solite/guide/en-cas-de-souci/")
        },
        {
          "text": "."
        }
      ]
    },
    {
      "kind": "h2",
      "text": "Ressources : le dongle est-il en bonne forme ?"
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
          "bold": "Ressources"
        },
        {
          "text": " ("
        },
        {
          "bold": "Resources"
        },
        {
          "text": ") répond à une question : le dongle est-il en bonne santé ? Un badge en haut donne la réponse en un mot : "
        },
        {
          "bold": "Tout va bien"
        },
        {
          "text": ", "
        },
        {
          "bold": "À surveiller"
        },
        {
          "text": " ou "
        },
        {
          "bold": "Critique"
        },
        {
          "text": ". Dessous, vous trouvez :"
        }
      ]
    },
    {
      "kind": "items",
      "ordered": false,
      "items": [
        [
          {
            "bold": "La ligne du réseau"
          },
          {
            "text": " : « Réseau : Ethernet, 100 Mbit/s » ou « Réseau : Wi-Fi »."
          }
        ],
        [
          {
            "bold": "La ligne Zigbee"
          },
          {
            "text": ", qui dit la fraîcheur de la radio : « Zigbee : dernier message il y a 12 s, 85 sur la dernière heure ». Elle indique « aucun message depuis le démarrage » quand rien n'a encore été entendu, et « aucun appareil appairé » sur un dongle sans appareil. Elle devient orange quand la radio est devenue muette alors que des appareils sont appairés."
          }
        ],
        [
          {
            "bold": "Quatre courbes sur 24 heures ou 30 jours"
          },
          {
            "text": " (le sélecteur est à droite) : mémoire rapide, mémoire, réactivité et signal Wi-Fi. Chacune montre sa pire valeur de la période. Appuyez sur "
          },
          {
            "bold": "Détails par jour"
          },
          {
            "text": " pour un tableau, jour par jour."
          }
        ],
        [
          {
            "bold": "Deux barres"
          },
          {
            "text": " : "
          },
          {
            "bold": "Recettes"
          },
          {
            "text": ", la place restante pour les recettes, et "
          },
          {
            "bold": "Stockage"
          },
          {
            "text": ", la place restante pour les données de votre maison. Elles sont vertes sous 70 %, orange jusqu'à 85 %, rouges au-delà."
          }
        ]
      ]
    },
    {
      "kind": "p",
      "runs": [
        {
          "text": "Une carte "
        },
        {
          "bold": "Santé"
        },
        {
          "text": " se trouve dessous. Elle dit comment Solite tourne : son mode, pourquoi il a démarré en dernier, le dernier incident et les redémarrages de la dernière heure et du dernier jour. Un dongle qui redémarre trop souvent est mis en mode sûr : "
        },
        {
          "link": "En cas de souci",
          "href": withBase("/fr/solite/guide/en-cas-de-souci/")
        },
        {
          "text": " dit ce que cela signifie."
        }
      ]
    }
  ]
};
