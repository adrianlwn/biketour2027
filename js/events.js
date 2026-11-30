// Événements, marchés et fermetures pendant le voyage (30 mai – 5 juin 2027).
// day = position dans DATES (0 = dim. 30 mai … 6 = sam. 5 juin) ; sure = date 2027 confirmée par une source officielle.
// Recherche : nov. 2026. Ce qui n'est pas confirmé est déduit des années précédentes.
export const EVENTS = [
  { day: 0, kind: "velo", sure: true, t: "Eroica Montalcino",
    p: "Grande randonnée vintage sur les routes blanches au sud de Siena (Crete, Val d’Orcia), départs de 7 h 30 à 9 h 30. Vous êtes dans le Chianti ce jour-là, donc hors du parcours, mais attendez-vous à des trains pleins de vélos et à des hôtels complets à Montalcino et Buonconvento ce week-end.",
    url: "https://www.eroica.cc/en/events/eroica-montalcino/" },
  { day: 0, kind: "vin", sure: false, t: "Cantine Aperte (probable)",
    p: "Le dernier week-end de mai, les domaines ouvrent leurs caves au public (29–30 mai 2027 probablement, date pas encore publiée). En 2026, Badia a Coltibuono et Brolio participaient, tous deux sur l’étape du jour. Réservez.",
    url: "https://www.lanazione.it/cosa-fare/cantine-aperte-2026-wjssbk68" },
  { day: 0, kind: "info", sure: true, t: "Dimanche : horaires réduits",
    p: "Fête-Dieu (processions, pas d’infiorata sur le parcours) et horaires du dimanche pour les trains : vérifiez la place vélo.",
    url: "" },
  { day: 1, kind: "attention", sure: false, t: "Asciano : musée Palazzo Corboli sans doute fermé",
    p: "La plupart des sources l’indiquent fermé le lundi et le mardi : vous risquez de le trouver fermé pendant tout votre passage.",
    url: "https://www.italia.it/it/toscana/asciano/luoghi-della-cultura/museo-palazzo-corboli" },
  { day: 3, kind: "info", sure: true, t: "2 juin, Festa della Repubblica",
    p: "Jour férié : commerces et pharmacies aux horaires des fêtes, restaurants et caves plus fréquentés. Réservez le dîner et les thermes à l’avance.",
    url: "https://cultura.gov.it/evento/festa-della-repubblica-e-domenica-al-museo-ingresso-gratuito-nei-musei-statali-il-2-e-il-7-giugno-2026" },
  { day: 5, kind: "marche", sure: false, t: "Marché de Pienza (vendredi matin)",
    p: "Marché hebdomadaire le vendredi, de 8 h 30 à 13 h, Via Mencattelli, selon plusieurs guides (un blog indique le mercredi).",
    url: "https://valdichianaliving.it/en/blog/weekly-markets" },
  { day: 5, kind: "fete", sure: false, t: "San Quirico : fête médiévale « Il Bianco e l’Azzurro » (possible)",
    p: "La fête médiévale du quartier des Canneti change de date chaque année : 23–25 mai en 2025, 5–7 juin en 2026. Si 2027 suit 2026, elle commencerait le jour de votre passage. À vérifier sur canneti.it.",
    url: "https://www.visittuscany.com/it/eventi/san-quirico-dorcia-il-bianco-e-lazzurro-giugno-2026/" },
  { day: 6, kind: "attention", sure: false, t: "Chiusi : tombes étrusques",
    p: "Les tombes peintes (Scimmia, Colle) étaient signalées fermées faute de personnel. Appelez le musée avant de compter dessus : +39 0578 20177.",
    url: "https://cultura.gov.it/luogo/museo-nazionale-etrusco-necropoli-di-poggio-renzo-e-tomba-del-colle" },
];
export const EVENT_KINDS = { velo: "🚲", vin: "🍷", info: "ℹ️", attention: "⚠️", marche: "🧺", fete: "🎉" };
