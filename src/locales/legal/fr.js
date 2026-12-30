// Pages juridiques en langage clair. {email} est remplacé par l’adresse d’assistance.
export default {
  privacyLink: 'Politique de confidentialité',
  termsLink: 'Conditions d’utilisation',
  privacy: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 30 décembre 2026',
    sections: [
      { h: 'Responsable', p: 'StockMachine est le nom commercial d’une personne physique (persona física) établie à Ciudad Juárez, Chihuahua, Mexique, responsable de vos données personnelles au sens de la loi fédérale mexicaine sur la protection des données personnelles détenues par les particuliers (LFPDPPP). Contact : {email}.' },
      { h: 'Ce que nous collectons', p: 'Pour les comptes : nom, e-mail, mot de passe haché, photo de profil facultative, votre rôle et votre offre. Pour votre entreprise : produits et leurs photos, catégories, fournisseurs et leurs coordonnées, racks, étagères, emplacements, niveaux de stock et l’historique de chaque mouvement de stock avec son auteur. Si vous activez les alertes de stock bas dans l’application Android, un jeton de notification de votre appareil. Ce site n’utilise ni cookies ni outils d’analyse ; il mémorise seulement votre choix de langue dans votre navigateur.' },
      { h: 'Pourquoi nous les utilisons', p: 'Pour faire fonctionner le service d’inventaire auquel vous vous êtes inscrit : connexion, synchronisation de vos données entre les applications web, de bureau et Android, historique et tableaux de bord, alertes de stock bas, facturation, e-mails de compte et de mot de passe. Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires.' },
      { h: 'Qui nous aide', p: 'Nos serveurs (DigitalOcean, aux États-Unis) stockent vos données. Stripe traite les paiements ; nous ne voyons jamais votre numéro de carte complet. Resend envoie les e-mails du compte. Le site, l’application web et l’application de bureau chargent leurs polices depuis Google Fonts, qui reçoit votre adresse IP à l’ouverture d’une page. Les alertes de stock bas arrivent sur les téléphones Android via le service de notifications d’Expo et Google Firebase ; une alerte contient le nom du produit et son niveau de stock. Si vous connectez Mercado Libre, nous échangeons le stock et les ventes de vos annonces liées avec votre compte Mercado Libre. Si vous connectez MerchantGo, ses ventes réduisent votre stock. Si vous connectez Google Drive, une copie de votre catalogue est enregistrée dans un dossier d’application privé de votre propre Drive. Les clés d’accès de ces connexions sont stockées chiffrées.' },
      { h: 'Vos droits', p: 'Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation (droits ARCO), et exporter votre inventaire à tout moment depuis l’application. Écrivez à {email} et nous répondrons sous 20 jours ouvrés.' },
      { h: 'Durée de conservation', p: 'Tant que votre compte est actif. Lorsque vous demandez la suppression de votre compte, nous supprimons vos données sous 30 jours, sauf ce que la loi fiscale ou comptable nous oblige à conserver. Les sauvegardes nocturnes du serveur sont conservées 14 jours puis supprimées.' },
      { h: 'Modifications', p: 'Si cette politique change de manière importante, nous en informerons les titulaires de compte par e-mail avant que le changement ne s’applique.' },
    ],
  },
  terms: {
    title: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour : 29 décembre 2026',
    sections: [
      { h: 'Le service', p: 'StockMachine est un logiciel d’inventaire pour les petites entreprises : applications web, Windows, Linux et Android. En créant un compte, vous acceptez ces conditions et la Politique de confidentialité.' },
      { h: 'Votre compte', p: 'Vous êtes responsable de votre compte et des membres de l’équipe que vous invitez. Gardez votre mot de passe privé et prévenez-nous à {email} si vous pensez que quelqu’un d’autre l’utilise.' },
      { h: 'Offres et facturation', p: 'L’offre Free est gratuite. Les offres payantes sont facturées chaque mois via Stripe au prix affiché lors de l’abonnement. Vous pouvez changer ou résilier votre offre à tout moment depuis votre profil ; la résiliation prend effet à la fin du mois payé et les mois passés ne sont pas remboursés.' },
      { h: 'Vos données', p: 'Les données de votre inventaire vous appartiennent. Vous pouvez les exporter à tout moment. Nous ne les utilisons que pour fournir le service, comme le décrit la Politique de confidentialité.' },
      { h: 'Services connectés', p: 'Mercado Libre, MerchantGo et Google Drive sont facultatifs. Leurs propres conditions s’appliquent, et nous ne sommes pas responsables de leurs pannes ni des changements qu’ils effectuent de leur côté.' },
      { h: 'Utilisation acceptable', p: 'N’utilisez pas StockMachine pour enfreindre la loi, accéder aux données d’autres entreprises, ni surcharger ou attaquer le service.' },
      { h: 'Disponibilité', p: 'Nous faisons en sorte que StockMachine fonctionne et le sauvegardons chaque nuit, mais nous ne pouvons pas promettre qu’il ne sera jamais interrompu.' },
      { h: 'Limitation de responsabilité', p: 'StockMachine enregistre le stock ; ce n’est pas un système comptable ni de facturation fiscale (CFDI). Dans la mesure permise par la loi, notre responsabilité est limitée au montant que vous nous avez payé au cours des trois derniers mois.' },
      { h: 'Droit applicable', p: 'Ces conditions sont régies par le droit mexicain. Nous informerons les titulaires de compte par e-mail avant l’entrée en vigueur de changements importants.' },
    ],
  },
}
