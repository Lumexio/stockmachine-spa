// Plain-language legal pages. {email} is replaced with the support address.
export default {
  privacyLink: 'Privacy Policy',
  termsLink: 'Terms of Service',
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 30, 2026',
    sections: [
      { h: 'Who is responsible', p: 'StockMachine is the trade name of an individual (persona física) based in Ciudad Juárez, Chihuahua, Mexico, who is responsible for your personal data under Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP). Contact: {email}.' },
      { h: 'What we collect', p: 'For accounts: name, email, a hashed password, an optional profile photo, your role and your plan. For your business: products and their photos, categories, suppliers and their contact details, racks, shelves, locations, stock levels and the history of every stock movement with who made it. If you turn on low-stock alerts in the Android app, a push token for your device. This website uses no cookies or analytics; it only remembers your language choice in your browser.' },
      { h: 'Why we use it', p: 'To run the inventory service you signed up for: sign-in, syncing your data between the web, desktop and Android apps, history and dashboards, low-stock alerts, billing, and account and password emails. We do not sell your data or use it for advertising.' },
      { h: 'Who helps us', p: 'Our servers (DigitalOcean, in the United States) store your data. Stripe handles payments; we never see your full card number. Resend sends account emails. The website, the web app and the desktop app load their fonts from Google Fonts, which receives your IP address when a page opens. Low-stock alerts reach Android phones through Expo’s push service and Google Firebase; an alert contains the product name and its stock level. If you connect Mercado Libre, we exchange stock and sales for your linked listings with your Mercado Libre account. If you connect MerchantGo, its sales reduce your stock. If you connect Google Drive, a copy of your catalog is saved in a private app folder in your own Drive. Access keys for these connections are stored encrypted.' },
      { h: 'Your rights', p: 'You can ask to access, correct or delete your data, or object to its use (ARCO rights), and you can export your inventory at any time from the app. Write to {email} and we will answer within 20 business days.' },
      { h: 'How long we keep it', p: 'While your account is active. When you ask us to delete your account, we delete your data within 30 days, except what tax or accounting law requires us to keep. Nightly server backups are kept for 14 days and then deleted.' },
      { h: 'Changes', p: 'If this policy changes in a way that matters, we will tell account owners by email before the change applies.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: December 29, 2026',
    sections: [
      { h: 'The service', p: 'StockMachine is inventory software for small businesses: web, Windows, Linux and Android apps. By creating an account you accept these terms and the Privacy Policy.' },
      { h: 'Your account', p: 'You are responsible for your account and for the team members you invite. Keep your password private and tell us at {email} if you think someone else is using it.' },
      { h: 'Plans and billing', p: 'The Free plan costs nothing. Paid plans are billed monthly through Stripe at the price shown when you subscribe. You can change or cancel your plan at any time from your profile; a cancellation takes effect at the end of the paid month and past months are not refunded.' },
      { h: 'Your data', p: 'Your inventory data belongs to you. You can export it at any time. We only use it to provide the service, as described in the Privacy Policy.' },
      { h: 'Connected services', p: 'Mercado Libre, MerchantGo and Google Drive are optional. Their own terms apply to them, and we are not responsible for their outages or for changes they make on their side.' },
      { h: 'Acceptable use', p: 'Do not use StockMachine to break the law, to access other businesses’ data, or to overload or attack the service.' },
      { h: 'Availability', p: 'We work to keep StockMachine running and back it up nightly, but we cannot promise it will never be interrupted.' },
      { h: 'Limits of liability', p: 'StockMachine records stock; it is not an accounting or fiscal invoicing (CFDI) system. To the extent the law allows, our liability is limited to the amount you paid us in the last three months.' },
      { h: 'Law', p: 'These terms are governed by the laws of Mexico. We will tell account owners by email before material changes take effect.' },
    ],
  },
}
