// Páginas legales en lenguaje claro. {email} se reemplaza por la dirección de soporte.
export default {
  privacyLink: 'Aviso de privacidad',
  termsLink: 'Términos del servicio',
  privacy: {
    title: 'Aviso de privacidad',
    updated: 'Última actualización: 30 de diciembre de 2026',
    sections: [
      { h: 'Responsable', p: 'StockMachine es el nombre comercial de una persona física con domicilio en Ciudad Juárez, Chihuahua, México, responsable de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). Contacto: {email}.' },
      { h: 'Qué datos recabamos', p: 'De las cuentas: nombre, correo, contraseña cifrada (hash), foto de perfil opcional, tu rol y tu plan. De tu negocio: productos y sus fotos, categorías, proveedores y sus datos de contacto, racks, estantes, ubicaciones, niveles de stock y el historial de cada movimiento de inventario con quién lo hizo. Si activas las alertas de stock bajo en la app de Android, un token de notificaciones de tu dispositivo. Este sitio no usa cookies ni analítica; solo recuerda en tu navegador el idioma que elegiste.' },
      { h: 'Para qué los usamos', p: 'Para operar el servicio de inventario que contrataste: inicio de sesión, sincronización de tus datos entre las apps web, de escritorio y Android, historial y tableros, alertas de stock bajo, cobro y correos de la cuenta y de contraseña. No vendemos tus datos ni los usamos para publicidad.' },
      { h: 'Quién nos ayuda', p: 'Nuestros servidores (DigitalOcean, en Estados Unidos) almacenan tus datos. Stripe procesa los pagos; nunca vemos el número completo de tu tarjeta. Resend envía los correos de la cuenta. El sitio web, la app web y la app de escritorio cargan sus fuentes tipográficas desde Google Fonts, que recibe tu dirección IP al abrir una página. Las alertas de stock bajo llegan a los teléfonos Android a través del servicio de notificaciones de Expo y de Google Firebase; cada alerta contiene el nombre del producto y su nivel de stock. Si conectas Mercado Libre, intercambiamos el stock y las ventas de tus publicaciones vinculadas con tu cuenta de Mercado Libre. Si conectas MerchantGo, sus ventas descuentan tu stock. Si conectas Google Drive, se guarda una copia de tu catálogo en una carpeta privada de la app en tu propio Drive. Las claves de acceso de estas conexiones se guardan cifradas.' },
      { h: 'Tus derechos', p: 'Puedes solicitar el acceso, la rectificación o la cancelación de tus datos, u oponerte a su uso (derechos ARCO), y exportar tu inventario cuando quieras desde la app. Escribe a {email} y responderemos en un plazo máximo de 20 días hábiles.' },
      { h: 'Cuánto tiempo los guardamos', p: 'Mientras tu cuenta esté activa. Si pides eliminar tu cuenta, borramos tus datos en un plazo de 30 días, salvo lo que la ley fiscal o contable nos obligue a conservar. Los respaldos nocturnos del servidor se guardan 14 días y luego se eliminan.' },
      { h: 'Cambios', p: 'Si este aviso cambia de forma relevante, avisaremos por correo a los dueños de cuenta antes de que el cambio aplique.' },
    ],
  },
  terms: {
    title: 'Términos del servicio',
    updated: 'Última actualización: 29 de diciembre de 2026',
    sections: [
      { h: 'El servicio', p: 'StockMachine es un software de inventario para pequeños negocios: apps web, Windows, Linux y Android. Al crear una cuenta aceptas estos términos y el Aviso de privacidad.' },
      { h: 'Tu cuenta', p: 'Eres responsable de tu cuenta y de los miembros del equipo que invites. Mantén tu contraseña en privado y avísanos a {email} si crees que alguien más la está usando.' },
      { h: 'Planes y cobro', p: 'El plan Free no cuesta nada. Los planes de pago se cobran mensualmente a través de Stripe al precio mostrado al suscribirte. Puedes cambiar o cancelar tu plan cuando quieras desde tu perfil; la cancelación aplica al final del mes pagado y los meses anteriores no se reembolsan.' },
      { h: 'Tus datos', p: 'Los datos de tu inventario te pertenecen. Puedes exportarlos cuando quieras. Solo los usamos para prestar el servicio, como se describe en el Aviso de privacidad.' },
      { h: 'Servicios conectados', p: 'Mercado Libre, MerchantGo y Google Drive son opcionales. Se rigen por sus propios términos, y no somos responsables de sus caídas ni de los cambios que hagan de su lado.' },
      { h: 'Uso aceptable', p: 'No uses StockMachine para violar la ley, para acceder a datos de otros negocios ni para saturar o atacar el servicio.' },
      { h: 'Disponibilidad', p: 'Trabajamos para mantener StockMachine en funcionamiento y lo respaldamos cada noche, pero no podemos prometer que nunca se interrumpa.' },
      { h: 'Límites de responsabilidad', p: 'StockMachine registra inventario; no es un sistema contable ni de facturación fiscal (CFDI). En la medida que la ley lo permita, nuestra responsabilidad se limita al monto que nos pagaste en los últimos tres meses.' },
      { h: 'Ley aplicable', p: 'Estos términos se rigen por las leyes de México. Avisaremos por correo a los dueños de cuenta antes de que entren en vigor cambios importantes.' },
    ],
  },
}
