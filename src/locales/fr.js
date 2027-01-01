import legal from './legal/fr.js'

export default {
  "legal": legal,
  "nav": {
    "label": "Principal",
    "home": "Accueil",
    "pricing": "Tarifs",
    "download": "Téléchargements",
    "language": "Langue",
    "start": "Commencer gratuitement"
  },
  "home": {
    "title": "Sachez ce qu’il y a sur vos étagères.",
    "body": "StockMachine suit vos produits, chaque mouvement de stock et les alertes de stock bas, pour une boutique ou dix sites. Sur le web, le bureau et Android.",
    "ctaFree": "Commencer gratuitement",
    "ctaPricing": "Comparer les offres",
    "freeNote": "Gratuit pour un site et jusqu’à 50 produits. Sans carte bancaire.",
    "merchantgoTitle": "fonctionne-avec-merchantgo.txt",
    "merchantgoBody": "Vous tenez un restaurant ou un bar ? Avec Pro et Max, connectez la caisse MerchantGo : chaque commande payée retire ses ingrédients de StockMachine, les remboursements les remettent, et les plats que vous ne pouvez plus préparer apparaissent épuisés à la caisse.",
    "merchantgoCta": "Découvrir MerchantGo",
    "featuresTitle": "ce-qu-il-fait.txt",
    "features": [
      {
        "title": "Des produits en ordre",
        "desc": "Produits, catégories, rayonnages et étagères au même endroit."
      },
      {
        "title": "Chaque mouvement enregistré",
        "desc": "Chaque entrée et sortie est conservée avec qui et quand, sans modification possible."
      },
      {
        "title": "Alertes de stock bas",
        "desc": "Le tableau de bord signale ce qui passe sous son minimum avant la rupture."
      },
      {
        "title": "Plusieurs sites",
        "desc": "Jusqu’à 5 avec Pro et 10 avec Max, depuis la barre du haut."
      },
      {
        "title": "Équipes et rôles",
        "desc": "Invitez vos collègues comme membres ou admins avec les offres Team."
      },
      {
        "title": "Import et export",
        "desc": "Excel en Free ; CSV et JSON avec les offres payantes ; rapports PDF avec Max."
      },
      {
        "title": "Web, bureau et Android",
        "desc": "L’application de bureau fonctionne hors ligne et se synchronise au retour du réseau."
      },
      {
        "title": "Cinq langues",
        "desc": "Anglais, espagnol, français, japonais et russe."
      }
    ]
  },
  "board": {
    "title": "tableau-stock.demo",
    "sticker": "essayez",
    "caption": "Tableau de stock d’exemple",
    "product": "Produit",
    "level": "Niveau",
    "stock": "Stock",
    "move": "Mouvement",
    "min": "min {min}",
    "low": "Bas",
    "out": "Retirer {n} {item}",
    "in": "Ajouter {n} {item}",
    "units": "{n} unités",
    "value": "Valeur {value}",
    "lowCount": "{n} sous le minimum",
    "history": "Historique des mouvements",
    "empty": "Aucun mouvement pour l’instant. Utilisez les boutons + et - pour en ajouter un.",
    "entry": "+{n} {item} (désormais {qty})",
    "withdrawal": "-{n} {item} (désormais {qty})",
    "alert": "{item} est sous son minimum de {min}.",
    "restocked": "{item} est revenu au-dessus de son minimum.",
    "demo": "Une démo : rien n’est enregistré et rien ne quitte cette page.",
    "reset": "Réinitialiser",
    "items": {
      "beans": "Café en grains 1 kg",
      "milk": "Lait 1 L",
      "cups": "Gobelets en carton",
      "lids": "Couvercles de gobelet",
      "sugar": "Sucre 1 kg"
    }
  },
  "pricing": {
    "title": "Des offres simples. Commencez gratuitement.",
    "intro": "Passez à l’offre supérieure quand il vous faut plus de sites, de produits ou de collègues. Prix en dollars américains ; payez à l’année et obtenez deux mois offerts.",
    "perMonth": "/mois",
    "perYear": "/an",
    "monthly": "Mensuel",
    "yearly": "Annuel",
    "yearlySave": "2 mois offerts",
    "solo": "Solo",
    "team": "Team",
    "soloTeam": "{solo} en solo, {team} pour une équipe",
    "choose": "Choisir {plan}",
    "start": "Commencer gratuitement",
    "sticker": "populaire",
    "note": "Les offres payantes se choisissent et se paient dans l’application web après connexion. Le serveur applique ces limites.",
    "plans": {
      "free": {
        "name": "Free",
        "tagline": "Pour essayer et pour les très petites boutiques.",
        "features": [
          "1 site",
          "Jusqu’à 100 produits",
          "1 utilisateur",
          "Fonctionne sur cet appareil sans compte cloud",
          "Synchronisation entre appareils via votre propre Google Drive",
          "Export Excel (.xlsx)"
        ]
      },
      "pro": {
        "name": "Pro",
        "tagline": "Pour les boutiques qui grandissent, avec quelques personnes.",
        "features": [
          "3 sites",
          "Jusqu’à 1 000 produits",
          "Jusqu’à 10 comptes avec Team",
          "Web, bureau et Android synchronisés sur nos serveurs",
          "Import et export CSV, JSON et Excel"
        ]
      },
      "max": {
        "name": "Max",
        "tagline": "Pour plusieurs sites et des équipes plus grandes.",
        "features": [
          "10 sites",
          "Jusqu’à 5 000 produits",
          "Jusqu’à 50 comptes avec Team",
          "Gestion des membres de l’équipe",
          "Rapports PDF",
          "Import et export CSV, JSON et Excel"
        ]
      }
    }
  },
  "download": {
    "title": "Obtenir StockMachine",
    "intro": "Utilisez-le dans le navigateur, ou installez l’application de bureau (hors ligne) ou l’application Android.",
    "desktop": "Bureau",
    "desktopBody": "Windows et Linux. Fonctionne hors ligne et se synchronise au retour du réseau.",
    "windows": "Installateur Windows (.exe)",
    "linux": "Paquet Linux (.deb)",
    "android": "Android",
    "androidBody": "Pour les téléphones et tablettes en magasin.",
    "apk": "Application Android (.apk)",
    "web": "Application web",
    "webBody": "Rien à installer. Connectez-vous depuis n’importe quel navigateur.",
    "openWeb": "Ouvrir l’application web",
    "latest": "Dernière version : {version}",
    "checking": "Recherche de la dernière version...",
    "note": "Les téléchargements proviennent des versions officielles de StockMachine sur GitHub. Les comptes et l’inventaire sont stockés sur les serveurs de StockMachine ; les catalogues de l’offre Free peuvent se synchroniser via votre propre Google Drive."
  },
  "footer": {
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "coffee": "Offrir un café au développeur",
    "maker": "Un produit Comet Pocket Machinery",
    "rights": "© 2026 StockMachine. Prix en dollars américains."
  }
}
