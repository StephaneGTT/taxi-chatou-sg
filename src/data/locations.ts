import type { Location } from '@/types';

/**
 * Pages locales. Le contenu décrit le service de transport proposé DEPUIS/VERS ces communes.
 * Il ne doit jamais laisser entendre que l'entreprise dispose d'un établissement physique
 * dans chaque ville : l'activité rayonne depuis Chatou et l'Ouest parisien.
 */
export const locations: Location[] = [
  {
    slug: 'taxi-croissy-sur-seine',
    name: 'Croissy-sur-Seine',
    title: 'Taxi à Croissy-sur-Seine',
    h1: 'Taxi à Croissy-sur-Seine : gare RER A et aéroports',
    metaTitle: 'Taxi Croissy-sur-Seine | Gare RER A et Aéroports',
    metaDescription:
      'Taxi à Croissy-sur-Seine 24h/24 et 7j/7 : gare RER A Chatou–Croissy, aéroports Orly et Roissy, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '78290',
    tagline: 'Votre taxi de proximité à Croissy-sur-Seine',
    heroLede:
      'Des quais de Seine aux quartiers pavillonnaires, nous assurons vos transferts aéroports et vos liaisons vers les gares depuis Croissy-sur-Seine. Voisine immédiate de Chatou, la commune partage la gare RER A Chatou–Croissy : notre taxi complète le train en porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Croissy-sur-Seine, commune résidentielle des bords de Seine, est la voisine immédiate de Chatou, avec laquelle elle partage la gare RER A Chatou–Croissy.',
      'Entre le centre-ville, les quais et les quartiers pavillonnaires, les besoins de transport y sont nombreux : aéroports, gares, trajets professionnels et sorties.',
    ],
    needs: [
      'Transferts aéroports au départ du centre ou des quartiers résidentiels.',
      'Liaisons vers Saint-Lazare, Montparnasse et la gare RER A Chatou–Croissy.',
      'Déplacements professionnels vers Paris, La Défense et les gares.',
      'Compléments ou alternatives au RER A pour les trajets avec bagages.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'La Défense', detail: 'Déplacements d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Montparnasse et le RER A Chatou–Croissy.' },
      { label: 'Chatou & communes voisines', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Croissy-sur-Seine.',
      'Idéal pour les trajets avec bagages ou en soirée, en complément du RER.',
      'Réservation conseillée pour les horaires de pointe.',
    ],
    faq: [
      {
        question: 'Proposez-vous une alternative au RER A ?',
        answer:
          'Notre service est une solution de porte à porte, particulièrement utile avec des bagages, en soirée ou pour un trajet direct sans correspondance. Il fonctionne sur réservation.',
      },
      {
        question: 'Un trajet vers une gare parisienne se réserve-t-il à l’avance ?',
        answer:
          'Oui, de préférence. Communiquez l’heure de votre train : nous calons la prise en charge à Croissy-sur-Seine pour vous déposer à Saint-Lazare, Montparnasse ou Gare de Lyon, avec une marge pour la traversée de Paris.',
      },
    ],
  },
  {
    slug: 'taxi-le-vesinet',
    name: 'Le Vésinet',
    title: 'Taxi au Vésinet',
    h1: 'Taxi au Vésinet : gares RER A et transferts aéroports',
    metaTitle: 'Taxi Le Vésinet | Gare RER A, Orly et Roissy',
    metaDescription:
      'Taxi au Vésinet 24h/24 et 7j/7 : gares RER A, Orly, Roissy CDG, transferts gares. Réservez en ligne ou par téléphone, tarif annoncé avant le départ.',
    postalCode: '78110',
    tagline: 'Taxi au Vésinet sur réservation, au départ de Chatou',
    heroLede:
      'Dans la ville-parc du Vésinet, des abords des lacs aux gares du RER A, nous organisons vos transferts aéroports, vos liaisons vers les gares parisiennes et vos déplacements professionnels. Un service soigné et ponctuel, de porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Le Vésinet, ville-parc réputée pour ses lacs et son urbanisme paysager, est l’une des communes résidentielles les plus prisées de l’Ouest parisien, desservie par le RER A.',
      'Voisine de Chatou, elle appelle un service de transport soigné et ponctuel, des abords de ses lacs jusqu’aux gares du RER A (Le Vésinet-Centre, Le Vésinet–Le Pecq).',
    ],
    needs: [
      'Transferts aéroports au départ du Vésinet.',
      'Dessertes des gares parisiennes : Saint-Lazare, Gare du Nord, Montparnasse.',
      'Déplacements professionnels vers Paris et La Défense.',
      'Trajets privés pour sorties et événements.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports.' },
      { label: 'La Défense', detail: 'Trajets d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Gare du Nord, Montparnasse.' },
      { label: 'Chatou & communes voisines', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix au Vésinet.',
      'Service soigné et ponctuel, sur réservation.',
      'Durées estimées lors de la demande.',
    ],
    faq: [
      {
        question: 'Prenez-vous en charge les trajets depuis les quartiers résidentiels du Vésinet ?',
        answer:
          'Oui. Des abords des lacs aux villas et aux gares du RER A, la prise en charge se fait à l’adresse exacte de votre choix, pour un trajet direct et ponctuel.',
      },
      {
        question: 'Desservez-vous les gares RER A du Vésinet ?',
        answer:
          'Oui. Nous relions Le Vésinet-Centre et Le Vésinet–Le Pecq, mais aussi, en porte à porte, les gares parisiennes et les aéroports, sans correspondance ni attente sur le quai.',
      },
    ],
  },
  {
    slug: 'taxi-montesson',
    name: 'Montesson',
    title: 'Taxi à Montesson',
    h1: 'Taxi à Montesson : prise en charge à domicile, 24h/24 et 7j/7',
    metaTitle: 'Taxi Montesson | Départ à Domicile, Aéroports',
    metaDescription:
      'Taxi à Montesson 24h/24 et 7j/7 : départ à domicile, aéroports, transferts gares. Réservez en ligne ou par téléphone, réponse rapide.',
    postalCode: '78360',
    tagline: 'Votre taxi de proximité à Montesson',
    heroLede:
      'À Montesson, de la plaine maraîchère aux quartiers résidentiels, le taxi apporte une réponse directe là où les transports en commun se font rares. Nous assurons vos transferts aéroports, vos liaisons vers les gares et vos trajets du quotidien, de porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Montesson, connue pour sa plaine maraîchère et ses quartiers résidentiels, est une commune voisine de Chatou, à deux pas de la boucle de la Seine et des grands axes (A14).',
      'Moins desservie par les transports en commun, elle se prête particulièrement au transport de porte à porte, pour les aéroports comme pour les rendez-vous du quotidien.',
    ],
    needs: [
      'Transferts aéroports au départ de Montesson.',
      'Liaisons vers les gares parisiennes et la gare de Sartrouville.',
      'Déplacements professionnels vers Paris, La Défense et les gares.',
      'Trajets privés et liaisons locales.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'La Défense', detail: 'Déplacements d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Gare de Lyon, Montparnasse.' },
      { label: 'Chatou & Sartrouville', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Montesson.',
      'Solution adaptée aux quartiers peu desservis par les transports en commun.',
      'Réservation conseillée, surtout pour les départs matinaux.',
    ],
    faq: [
      {
        question: 'Desservez-vous toute la commune de Montesson ?',
        answer:
          'Oui, du centre aux quartiers de la plaine et des bords de Seine. La prise en charge se fait à l’adresse de votre choix, sur réservation.',
      },
      {
        question: 'Montesson étant peu desservie par le train, le taxi est-il adapté ?',
        answer:
          'Tout à fait. Sans gare sur la commune, le taxi vous relie directement à la gare de Sartrouville, au RER A ou aux aéroports, à toute heure, depuis la plaine comme depuis les quartiers résidentiels.',
      },
    ],
  },
  {
    slug: 'taxi-rueil-malmaison',
    name: 'Rueil-Malmaison',
    title: 'Taxi à Rueil-Malmaison',
    h1: 'Taxi à Rueil-Malmaison : RER A, La Défense et aéroports',
    metaTitle: 'Taxi Rueil-Malmaison | RER A, La Défense, Aéroports',
    metaDescription:
      'Taxi à Rueil-Malmaison 24h/24 et 7j/7 : RER A, La Défense, aéroports Orly et Roissy, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '92500',
    tagline: 'Taxi à Rueil-Malmaison sur réservation, au départ de Chatou',
    heroLede:
      'Aux portes de La Défense, Rueil-Malmaison mêle pôles d’affaires, quartiers résidentiels et sites comme le château de Malmaison. Nous y assurons vos déplacements professionnels, vos transferts aéroports et vos liaisons vers les gares, de porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Rueil-Malmaison, grande ville des Hauts-de-Seine aux portes de l’Ouest parisien, est voisine de Chatou et desservie par le RER A, à quelques minutes de La Défense.',
      'Entre pôles d’affaires, quartiers résidentiels et sites comme le château de Malmaison, les besoins de transport y sont variés, du déplacement professionnel au transfert vers une gare.',
    ],
    needs: [
      'Déplacements professionnels vers La Défense et Paris.',
      'Transferts aéroports au départ de Rueil-Malmaison.',
      'Dessertes de Saint-Lazare, Gare de Lyon et de la gare RER A de Rueil.',
      'Trajets privés, sorties et liaisons locales.',
    ],
    destinations: [
      { label: 'La Défense', detail: 'Déplacements d’affaires, à quelques minutes.' },
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Gare de Lyon, Gare du Nord.' },
      { label: 'Chatou & Paris Ouest', detail: 'Liaisons locales et professionnelles.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Rueil-Malmaison.',
      'Accès rapide à La Défense et aux grands axes (A86, A13).',
      'Service sur réservation, 24h/24 et 7j/7.',
    ],
    faq: [
      {
        question: 'Assurez-vous les trajets vers La Défense ?',
        answer:
          'Oui. Rueil-Malmaison est à quelques minutes de La Défense : nous organisons vos déplacements professionnels de porte à porte, ponctuels, sur réservation.',
      },
      {
        question: 'Quelle gare parisienne desservez-vous le plus souvent depuis Rueil ?',
        answer:
          'Le plus souvent Saint-Lazare et la Gare de Lyon, selon votre destination. Nous assurons aussi la gare RER A de Rueil et les autres gares parisiennes, en anticipant le trafic vers Paris.',
      },
    ],
  },
  {
    slug: 'taxi-carrieres-sur-seine',
    name: 'Carrières-sur-Seine',
    title: 'Taxi à Carrières-sur-Seine',
    h1: 'Taxi à Carrières-sur-Seine : bords de Seine et aéroports',
    metaTitle: 'Taxi Carrières-sur-Seine | Gare, Aéroports 24h/24 et 7j/7',
    metaDescription:
      'Taxi à Carrières-sur-Seine 24h/24 et 7j/7 : gare, aéroports Orly et Roissy, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '78420',
    tagline: 'Taxi à Carrières-sur-Seine sur réservation, au départ de Chatou',
    heroLede:
      'Nichée dans la boucle de la Seine, Carrières-sur-Seine n’a pas de gare sur son territoire : notre taxi relie directement vos coteaux et vos quais au RER A de Chatou–Croissy, aux aéroports et aux gares parisiennes, sans correspondance, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Carrières-sur-Seine, nichée dans la boucle de la Seine entre Chatou et Houilles, est une commune résidentielle au cadre préservé.',
      'Ses coteaux, ses quais et ses quartiers pavillonnaires appellent un transport de porte à porte pratique, pour les aéroports comme pour les trajets du quotidien.',
      'Par ailleurs, la commune n’a pas de gare sur son territoire. Pour rejoindre le RER A à Chatou–Croissy ou la gare Houilles–Carrières, le taxi assure donc une liaison directe. Ainsi, vous voyagez sans correspondance, même tôt le matin ou avec des bagages.',
    ],
    needs: [
      'Transferts aéroports au départ de Carrières-sur-Seine.',
      'Liaisons vers Saint-Lazare, Montparnasse et la gare Houilles–Carrières.',
      'Déplacements professionnels vers Paris et La Défense.',
      'Liaisons vers les gares et les communes voisines.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports.' },
      { label: 'La Défense', detail: 'Déplacements d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Montparnasse, Gare de l’Est.' },
      { label: 'Chatou & Houilles', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Carrières-sur-Seine.',
      'Service de porte à porte, utile avec des bagages ou en soirée.',
      'Service sur réservation, 24h/24 et 7j/7.',
    ],
    faq: [
      {
        question: 'Venez-vous me chercher à domicile à Carrières-sur-Seine ?',
        answer:
          'Oui. La prise en charge se fait à l’adresse exacte de votre choix, du centre aux coteaux et aux bords de Seine, sur réservation.',
      },
      {
        question: 'Combien de temps à l’avance réserver à Carrières-sur-Seine ?',
        answer:
          'Indiquez votre adresse, votre destination et l’heure souhaitée, et nous confirmons la prise en charge. Pensez à réserver à l’avance pour garantir la disponibilité — davantage encore pour un horaire précis (train, vol ou rendez-vous).',
      },
      {
        question: 'Assurez-vous les départs aéroport de nuit depuis Carrières-sur-Seine ?',
        answer:
          'Oui. Notre service fonctionne 24h/24 et 7j/7. Ainsi, nous assurons les départs très tôt le matin comme les retours tardifs. Pensez toutefois à réserver à l’avance pour garantir la disponibilité.',
      },
    ],
  },
  {
    slug: 'taxi-houilles',
    name: 'Houilles',
    title: 'Taxi à Houilles',
    h1: 'Taxi à Houilles : gare, aéroports et rendez-vous',
    metaTitle: 'Taxi Houilles | Gare, Aéroports, Rendez-vous',
    metaDescription:
      'Taxi à Houilles 24h/24 et 7j/7 : gare Houilles–Carrières, aéroports, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '78800',
    tagline: 'Taxi à Houilles sur réservation, au départ de Chatou',
    heroLede:
      'À Houilles, en complément de la gare Houilles–Carrières (Transilien J et L), le taxi vous emmène de porte à porte vers les aéroports et les gares parisiennes. Utile avec des bagages, en soirée ou pour un départ matinal, notre service fonctionne 24h/24 et 7j/7, sur réservation.',
    context: [
      'Houilles, commune animée de l’Ouest parisien proche de Chatou, est desservie par la gare Houilles–Carrières-sur-Seine (Transilien lignes J et L, RER A à proximité).',
      'Son tissu résidentiel dense et ses commerces génèrent de nombreux besoins de transport, des transferts aéroports aux liaisons vers les gares.',
      'En complément du train, le taxi apporte une réponse directe de porte à porte. En effet, il se révèle utile avec des bagages, en soirée ou pour un départ matinal vers un aéroport. De plus, il évite les correspondances et l’attente sur le quai.',
    ],
    needs: [
      'Transferts aéroports au départ de Houilles.',
      'Dessertes des gares parisiennes depuis la gare Houilles–Carrières.',
      'Déplacements professionnels vers Paris et La Défense.',
      'Compléments à la gare pour les trajets avec bagages ou horaires décalés.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'La Défense', detail: 'Déplacements d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Gare du Nord, Gare de Lyon.' },
      { label: 'Chatou & Sartrouville', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Houilles.',
      'Utile pour les départs matinaux ou les retours tardifs, hors horaires de train.',
      'Service sur réservation, 24h/24 et 7j/7.',
    ],
    faq: [
      {
        question: 'Puis-je réserver un trajet tôt le matin depuis Houilles ?',
        answer:
          'Oui. Pour les départs matinaux, notamment vers les aéroports, une réservation anticipée est recommandée afin de garantir la disponibilité.',
      },
      {
        question: 'Desservez-vous la gare de Houilles–Carrières ?',
        answer:
          'Oui. Nous assurons les transferts depuis et vers la gare de Houilles–Carrières, ainsi que vers les gares parisiennes. Par ailleurs, nous vous déposons à l’adresse de votre choix, sans correspondance.',
      },
      {
        question: 'Depuis Houilles, comment rejoindre une gare parisienne ?',
        answer:
          'Au départ de votre adresse ou de la gare Houilles–Carrières, nous vous conduisons à Saint-Lazare, à la Gare du Nord ou à la Gare de Lyon, de porte à porte avec vos bagages, sans correspondance ni attente sur le quai.',
      },
    ],
  },
  {
    slug: 'taxi-le-pecq',
    name: 'Le Pecq',
    title: 'Taxi au Pecq',
    h1: 'Taxi au Pecq : gare RER A et transferts aéroports',
    metaTitle: 'Taxi Le Pecq | Gare RER A, Orly et Roissy',
    metaDescription:
      'Taxi au Pecq (78) 24h/24 et 7j/7 : gare RER A Le Vésinet–Le Pecq, aéroports Orly et Roissy, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '78230',
    tagline: 'Taxi au Pecq sur réservation, au départ de Chatou',
    heroLede:
      'Au pied de Saint-Germain-en-Laye, le long des bords de Seine, Le Pecq partage la gare RER A Le Vésinet–Le Pecq. Nous complétons le train par une liaison directe vers les aéroports, les gares parisiennes et vos rendez-vous, de porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Le Pecq, commune des bords de Seine au pied de Saint-Germain-en-Laye, est voisine du Vésinet et toute proche de Chatou.',
      'Entre les quais, le centre et les quartiers résidentiels, les besoins de transport y sont nombreux : aéroports, gares, trajets professionnels et sorties.',
      'La commune partage la gare RER A Le Vésinet–Le Pecq. En complément du train, le taxi assure une liaison directe de porte à porte. Ainsi, vous voyagez sans correspondance, même tôt le matin ou avec des bagages.',
    ],
    needs: [
      'Transferts aéroports au départ du Pecq.',
      'Liaisons vers les gares parisiennes et la gare Le Vésinet–Le Pecq.',
      'Déplacements professionnels vers Paris et La Défense.',
      'Compléments au RER A pour les trajets avec bagages ou horaires décalés.',
    ],
    destinations: [
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'La Défense', detail: 'Déplacements d’affaires.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Montparnasse, Le Vésinet–Le Pecq.' },
      { label: 'Chatou & Le Vésinet', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix au Pecq.',
      'Service de porte à porte, utile avec des bagages ou en soirée.',
      'Service sur réservation, 24h/24 et 7j/7.',
    ],
    faq: [
      {
        question: 'Desservez-vous la gare du Vésinet–Le Pecq ?',
        answer:
          'Oui. Nous assurons les transferts depuis et vers la gare Le Vésinet–Le Pecq (RER A), ainsi que vers les gares parisiennes. Par ailleurs, nous vous déposons à l’adresse de votre choix, sans correspondance.',
      },
      {
        question: 'Le taxi est-il utile pour un départ en train depuis Le Pecq ?',
        answer:
          'Oui, surtout avec des bagages ou tôt le matin : plutôt que le RER A et ses correspondances, nous vous déposons directement à Saint-Lazare, Montparnasse ou Gare de Lyon, à l’heure de votre train.',
      },
    ],
  },
  {
    slug: 'taxi-nanterre',
    name: 'Nanterre',
    title: 'Taxi à Nanterre',
    h1: 'Taxi à Nanterre : La Défense, gares et aéroports',
    metaTitle: 'Taxi Nanterre | La Défense, Gares, Aéroports',
    metaDescription:
      'Taxi à Nanterre (92) 24h/24 et 7j/7 : La Défense, RER A, aéroports Orly et Roissy, transferts gares. Réservez en ligne ou par téléphone.',
    postalCode: '92000',
    tagline: 'Taxi à Nanterre sur réservation, au départ de Chatou',
    heroLede:
      'Préfecture des Hauts-de-Seine aux portes de La Défense, Nanterre conjugue quartier d’affaires, université et zones résidentielles. Nous y assurons vos déplacements professionnels, vos transferts aéroports et vos liaisons vers les gares, de porte à porte, 24h/24 et 7j/7, sur réservation.',
    context: [
      'Nanterre, préfecture des Hauts-de-Seine aux portes de La Défense, est voisine de Rueil-Malmaison et proche de Chatou.',
      'Entre le quartier d’affaires, l’université et les zones résidentielles, les besoins de transport y sont variés : aéroports, déplacements professionnels, gares et trajets du quotidien.',
      'La ville est desservie par le RER A (Nanterre-Préfecture, Nanterre-Ville, Nanterre-Université) et le Transilien. En complément, le taxi offre une liaison directe de porte à porte, notamment avec des bagages ou aux horaires décalés.',
    ],
    needs: [
      'Déplacements professionnels vers La Défense et Paris.',
      'Transferts aéroports au départ de Nanterre.',
      'Dessertes de Saint-Lazare, Gare de Lyon et des gares via le RER A.',
      'Liaisons vers les gares et les communes voisines.',
    ],
    destinations: [
      { label: 'La Défense', detail: 'Déplacements d’affaires de porte à porte.' },
      { label: 'Roissy CDG / Orly', detail: 'Transferts aéroports organisés.' },
      { label: 'Gares parisiennes', detail: 'Saint-Lazare, Gare de Lyon, RER A.' },
      { label: 'Chatou & Rueil-Malmaison', detail: 'Liaisons locales.' },
    ],
    practical: [
      'Prise en charge à l’adresse de votre choix à Nanterre.',
      'Idéal pour les déplacements d’affaires vers La Défense et les trajets avec bagages.',
      'Service sur réservation, 24h/24 et 7j/7.',
    ],
    faq: [
      {
        question: 'Assurez-vous les trajets vers La Défense depuis Nanterre ?',
        answer:
          'Oui. Nanterre est aux portes de La Défense : nous organisons vos déplacements professionnels de porte à porte, ponctuels, sur réservation. Par ailleurs, nous desservons Paris et les gares parisiennes.',
      },
      {
        question: 'Rejoignez-vous les gares parisiennes depuis Nanterre ?',
        answer:
          'Oui. Depuis le quartier d’affaires, l’université ou les zones résidentielles, nous relions Saint-Lazare, la Gare de Lyon et les autres gares via le RER A, de porte à porte, avec vos bagages.',
      },
    ],
  },
  {
    slug: 'taxi-yvelines',
    name: 'Ouest parisien',
    title: 'Taxi dans l’Ouest parisien',
    postalCode: '78',
    metaDescription:
      'Taxi dans l’Ouest parisien et les Yvelines (78) 24h/24 et 7j/7 : Paris, La Défense, aéroports Orly et Roissy, gares. Réservez en ligne ou par téléphone.',
    tagline: 'Un service de proximité dans tout l’Ouest parisien',
    bookingCity: 'Chatou',
    heroLede:
      'Basés à Chatou (autorisation de stationnement à Chatou, Croissy-sur-Seine et Montesson), nous assurons sur réservation préalable vos trajets dans tout l’Ouest parisien vers Paris, La Défense et les aéroports franciliens, 24h/24 et 7j/7.',
    context: [
      'Basés à Chatou, nous bénéficions d’une autorisation de stationnement dans les communes de Chatou, Croissy-sur-Seine et Montesson. Sur réservation préalable, nous assurons aussi la prise en charge dans les communes voisines de l’Ouest parisien : Le Vésinet, Rueil-Malmaison, Carrières-sur-Seine, Houilles, Nanterre, Le Pecq et alentour.',
      'Cette page régionale regroupe nos zones desservies. Retrouvez plus bas la liste des communes où nous assurons une prise en charge de porte à porte, ainsi que nos liaisons vers Paris, La Défense et les aéroports.',
    ],
    needs: [
      'Transferts vers tous les aéroports franciliens (Roissy, Orly, Le Bourget, Beauvais).',
      'Transferts vers les gares parisiennes et les gares du secteur (RER A, Transilien).',
      'Déplacements professionnels vers Paris, La Défense et les pôles d’affaires.',
      'Trajets privés et liaisons entre communes et gares (RER A, Transilien).',
    ],
    destinations: [
      { label: 'Aéroports franciliens', detail: 'Roissy CDG, Orly, Le Bourget, Beauvais.' },
      { label: 'La Défense & Paris', detail: 'Déplacements professionnels et privés.' },
      { label: 'Communes de l’Ouest parisien', detail: 'Croissy, Le Vésinet, Montesson, Rueil…' },
      { label: 'Gares du secteur', detail: 'RER A (Chatou–Croissy) et Transilien (J, L).' },
    ],
    practical: [
      'Zone de service : Chatou, l’Ouest parisien et l’Île-de-France.',
      'Trajets de porte à porte sur réservation, 24h/24 et 7j/7.',
      'Estimations et modalités communiquées lors de la demande.',
    ],
    faq: [
      {
        question: 'Quelles communes desservez-vous autour de Chatou ?',
        answer:
          'Depuis Chatou, nous desservons notamment Croissy-sur-Seine, Le Vésinet, Montesson, Rueil-Malmaison, Carrières-sur-Seine, Houilles, Nanterre et Le Pecq, ainsi que les communes voisines. Votre commune n’y figure pas ? Contactez-nous pour confirmation.',
      },
      {
        question: 'Quelle est votre zone de service exacte ?',
        answer:
          'Nous rayonnons depuis Chatou sur l’Ouest parisien et l’Île-de-France. N’hésitez pas à nous préciser votre trajet lors de votre demande.',
      },
    ],
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
