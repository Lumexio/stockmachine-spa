import legal from './legal/es.js'

export default {
  "legal": legal,
  "nav": {
    "label": "Principal",
    "home": "Inicio",
    "pricing": "Precios",
    "download": "Descargas",
    "language": "Idioma",
    "start": "Empezar gratis"
  },
  "home": {
    "title": "Sabe qué hay en tus estantes.",
    "body": "StockMachine registra tus productos, cada movimiento de inventario y las alertas de stock bajo, para una tienda o diez ubicaciones. En la web, escritorio y Android.",
    "ctaFree": "Empezar gratis",
    "ctaPricing": "Comparar planes",
    "freeNote": "Gratis para una ubicación y hasta 50 productos. Sin tarjeta.",
    "merchantgoTitle": "funciona-con-merchantgo.txt",
    "merchantgoBody": "¿Tienes un restaurante o bar? En Pro y Max, conecta la caja MerchantGo: cada orden pagada descuenta sus ingredientes de StockMachine, los reembolsos los regresan y los platillos que ya no puedes preparar aparecen agotados en la caja.",
    "merchantgoCta": "Conoce MerchantGo",
    "featuresTitle": "que-hace.txt",
    "features": [
      {
        "title": "Productos en orden",
        "desc": "Productos, categorías, racks y estantes en un solo lugar."
      },
      {
        "title": "Cada movimiento registrado",
        "desc": "Cada entrada y salida queda guardada con quién y cuándo, y no se puede editar."
      },
      {
        "title": "Alertas de stock bajo",
        "desc": "El panel marca lo que está bajo su mínimo antes de que se acabe."
      },
      {
        "title": "Varias ubicaciones",
        "desc": "Hasta 5 en Pro y 10 en Max, cambiando desde la barra superior."
      },
      {
        "title": "Equipos y roles",
        "desc": "Invita a tu equipo como miembros o administradores en los planes Team."
      },
      {
        "title": "Importar y exportar",
        "desc": "Excel en Free; CSV y JSON en los planes de pago; reportes PDF en Max."
      },
      {
        "title": "Web, escritorio y Android",
        "desc": "La app de escritorio funciona sin internet y sincroniza al volver la conexión."
      },
      {
        "title": "Cinco idiomas",
        "desc": "Inglés, español, francés, japonés y ruso."
      }
    ]
  },
  "board": {
    "title": "tablero-stock.demo",
    "sticker": "pruébalo",
    "caption": "Tablero de inventario de ejemplo",
    "product": "Producto",
    "level": "Nivel",
    "stock": "Stock",
    "move": "Mover",
    "min": "mín. {min}",
    "low": "Bajo",
    "out": "Retirar {n} {item}",
    "in": "Agregar {n} {item}",
    "units": "{n} unidades",
    "value": "Valor {value}",
    "lowCount": "{n} bajo el mínimo",
    "history": "Historial de movimientos",
    "empty": "Aún no hay movimientos. Usa los botones + y - para registrar uno.",
    "entry": "+{n} {item} (ahora {qty})",
    "withdrawal": "-{n} {item} (ahora {qty})",
    "alert": "{item} está bajo su mínimo de {min}.",
    "restocked": "{item} volvió a estar sobre su mínimo.",
    "demo": "Es una demo: no se guarda nada y nada sale de esta página.",
    "reset": "Reiniciar",
    "items": {
      "beans": "Café en grano 1 kg",
      "milk": "Leche 1 L",
      "cups": "Vasos de papel",
      "lids": "Tapas para vaso",
      "sugar": "Azúcar 1 kg"
    }
  },
  "pricing": {
    "title": "Planes simples. Empieza gratis.",
    "intro": "Mejora cuando necesites más ubicaciones, productos o personas. Precios en dólares estadounidenses; paga al año y llévate dos meses gratis.",
    "perMonth": "/mes",
    "perYear": "/año",
    "monthly": "Mensual",
    "yearly": "Anual",
    "yearlySave": "2 meses gratis",
    "solo": "Solo",
    "team": "Team",
    "soloTeam": "{solo} individual, {team} para un equipo",
    "choose": "Elegir {plan}",
    "start": "Empezar gratis",
    "sticker": "popular",
    "note": "Los planes de pago se eligen y se pagan en la app web después de iniciar sesión. El servidor aplica estos límites.",
    "plans": {
      "free": {
        "name": "Free",
        "tagline": "Para probarlo y para tiendas muy pequeñas.",
        "features": [
          "1 ubicación",
          "Hasta 100 productos",
          "1 usuario",
          "Funciona en este dispositivo sin cuenta en la nube",
          "Sincroniza entre dispositivos con tu propio Google Drive",
          "Exportación a Excel (.xlsx)"
        ]
      },
      "pro": {
        "name": "Pro",
        "tagline": "Para tiendas que crecen, con pocas personas.",
        "features": [
          "3 ubicaciones",
          "Hasta 1,000 productos",
          "Hasta 10 cuentas en Team",
          "Web, escritorio y Android sincronizados en nuestros servidores",
          "Importa y exporta CSV, JSON y Excel"
        ]
      },
      "max": {
        "name": "Max",
        "tagline": "Para varias ubicaciones y equipos más grandes.",
        "features": [
          "10 ubicaciones",
          "Hasta 5,000 productos",
          "Hasta 50 cuentas en Team",
          "Administración de miembros del equipo",
          "Reportes PDF",
          "Importa y exporta CSV, JSON y Excel"
        ]
      }
    }
  },
  "download": {
    "title": "Obtén StockMachine",
    "intro": "Úsalo en el navegador, o instala la app de escritorio (funciona sin internet) o la app de Android.",
    "desktop": "Escritorio",
    "desktopBody": "Windows y Linux. Funciona sin internet y sincroniza al volver la conexión.",
    "windows": "Instalador de Windows (.exe)",
    "linux": "Paquete de Linux (.deb)",
    "android": "Android",
    "androidBody": "Para teléfonos y tabletas en el piso de venta.",
    "apk": "App de Android (.apk)",
    "web": "App web",
    "webBody": "Nada que instalar. Inicia sesión desde cualquier navegador.",
    "openWeb": "Abrir la app web",
    "latest": "Última versión: {version}",
    "checking": "Buscando la última versión...",
    "note": "Las descargas vienen de las versiones oficiales de StockMachine en GitHub. Las cuentas y el inventario se guardan en los servidores de StockMachine; los catálogos del plan Free pueden sincronizarse con tu propio Google Drive."
  },
  "footer": {
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "coffee": "Invítale un café al desarrollador",
    "maker": "Un producto de Comet Pocket Machinery",
    "rights": "© 2026 StockMachine. Precios en dólares estadounidenses."
  }
}
