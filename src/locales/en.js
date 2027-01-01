import legal from './legal/en.js'

export default {
  "legal": legal,
  "nav": {
    "label": "Main",
    "home": "Home",
    "pricing": "Pricing",
    "download": "Download",
    "language": "Language",
    "start": "Start free"
  },
  "home": {
    "title": "Know what is on your shelves.",
    "body": "StockMachine tracks your products, every stock movement and low-stock alerts, for one shop or ten locations. On the web, desktop and Android.",
    "ctaFree": "Start free",
    "ctaPricing": "Compare plans",
    "freeNote": "Free for one location and up to 50 products. No card needed.",
    "merchantgoTitle": "works-with-merchantgo.txt",
    "merchantgoBody": "Run a restaurant or bar? On Pro and Max, connect the MerchantGo register and every paid order takes its ingredients out of StockMachine, refunds put them back, and dishes you can no longer make show as sold out at the register.",
    "merchantgoCta": "Learn about MerchantGo",
    "featuresTitle": "what-it-does.txt",
    "features": [
      {
        "title": "Products in order",
        "desc": "Products, categories, racks and shelves in one place."
      },
      {
        "title": "Every movement on record",
        "desc": "Each entry and withdrawal is kept with who and when, and cannot be edited."
      },
      {
        "title": "Low-stock alerts",
        "desc": "The dashboard flags anything below its minimum before you run out."
      },
      {
        "title": "Several locations",
        "desc": "Up to 5 on Pro and 10 on Max, switched from the top bar."
      },
      {
        "title": "Teams and roles",
        "desc": "Invite teammates as members or admins on Team plans."
      },
      {
        "title": "Import and export",
        "desc": "Excel on Free; CSV and JSON on paid plans; PDF reports on Max."
      },
      {
        "title": "Web, desktop and Android",
        "desc": "The desktop app works offline and syncs when you are back online."
      },
      {
        "title": "Five languages",
        "desc": "English, Spanish, French, Japanese and Russian."
      }
    ]
  },
  "board": {
    "title": "stock-board.demo",
    "sticker": "try me",
    "caption": "Sample stock board",
    "product": "Product",
    "level": "Level",
    "stock": "Stock",
    "move": "Move",
    "min": "min {min}",
    "low": "Low",
    "out": "Withdraw {n} {item}",
    "in": "Add {n} {item}",
    "units": "{n} units",
    "value": "Value {value}",
    "lowCount": "{n} below minimum",
    "history": "Movement history",
    "empty": "No movements yet. Use the + and - buttons to log one.",
    "entry": "+{n} {item} (now {qty})",
    "withdrawal": "-{n} {item} (now {qty})",
    "alert": "{item} is below its minimum of {min}.",
    "restocked": "{item} is back above its minimum.",
    "demo": "A demo: nothing is saved and nothing leaves this page.",
    "reset": "Reset",
    "items": {
      "beans": "Coffee beans 1 kg",
      "milk": "Milk 1 L",
      "cups": "Paper cups",
      "lids": "Cup lids",
      "sugar": "Sugar 1 kg"
    }
  },
  "pricing": {
    "title": "Simple plans. Start free.",
    "intro": "Upgrade when you need more locations, products or teammates. Prices in US dollars; pay yearly and get two months free.",
    "perMonth": "/month",
    "perYear": "/year",
    "monthly": "Monthly",
    "yearly": "Yearly",
    "yearlySave": "2 months free",
    "solo": "Solo",
    "team": "Team",
    "soloTeam": "{solo} solo, {team} for a team",
    "choose": "Choose {plan}",
    "start": "Start free",
    "sticker": "popular",
    "note": "Paid plans are chosen and paid in the web app after you sign in. The server applies these limits.",
    "plans": {
      "free": {
        "name": "Free",
        "tagline": "For trying it out and very small shops.",
        "features": [
          "1 location",
          "Up to 100 products",
          "1 user",
          "Works on this device without a cloud account",
          "Sync between devices through your own Google Drive",
          "Excel (.xlsx) export"
        ]
      },
      "pro": {
        "name": "Pro",
        "tagline": "For growing shops with a few people.",
        "features": [
          "3 locations",
          "Up to 1,000 products",
          "Up to 10 accounts on Team",
          "Web, desktop and Android kept in sync on our servers",
          "Import and export CSV, JSON and Excel"
        ]
      },
      "max": {
        "name": "Max",
        "tagline": "For several locations and bigger teams.",
        "features": [
          "10 locations",
          "Up to 5,000 products",
          "Up to 50 accounts on Team",
          "Team member administration",
          "PDF reports",
          "Import and export CSV, JSON and Excel"
        ]
      }
    }
  },
  "download": {
    "title": "Get StockMachine",
    "intro": "Use it in the browser, or install the desktop app (works offline) or the Android app.",
    "desktop": "Desktop",
    "desktopBody": "Windows and Linux. Works offline and syncs when you are back online.",
    "windows": "Windows installer (.exe)",
    "linux": "Linux package (.deb)",
    "android": "Android",
    "androidBody": "For phones and tablets on the shop floor.",
    "apk": "Android app (.apk)",
    "web": "Web app",
    "webBody": "Nothing to install. Sign in from any browser.",
    "openWeb": "Open the web app",
    "latest": "Latest: {version}",
    "checking": "Checking the latest version...",
    "note": "Downloads come from the official StockMachine releases on GitHub. Accounts and inventory are stored on StockMachine servers; Free plan catalogs can sync through your own Google Drive."
  },
  "footer": {
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "coffee": "Buy the developer a coffee",
    "maker": "A Comet Pocket Machinery product",
    "rights": "© 2026 StockMachine. Prices in US dollars."
  }
}
