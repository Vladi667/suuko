/**
 * Démo Suuko : un serveur imaginaire, dans la page. Rien ne sort de l'ordinateur ou du téléphone.
 * Les logements, les prix et les textes sont des exemples. L'IA n'est pas branchée : le texte
 * proposé est écrit d'avance pour l'image montrée. Tout revient à zéro au rechargement.
 */
(() => {
  // Les fichiers se trouvent à côté de la page, où qu'elle soit ; l'application, elle, démarre à « / ».
  const base = (window.SUUKO_BASE = new URL('.', location.href).href);
  history.replaceState(null, '', '/');
  const image = (nom) => `${base}images/${nom}.jpg`;
  const uid = () => 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
  const ilYA = (jours, heures = 0) => new Date(Date.now() - jours * 864e5 - heures * 36e5).toISOString();
  const maintenant = () => new Date().toISOString();

  // ---- Données d'exemple
  const annonce = (state, priceXof, plus = {}) => ({
    id: uid(), marketplace: 'coinafrique', state, priceXof, externalUrl: 'https://ci.coinafrique.com',
    publishedAt: null, delistedAt: null, soldAt: null, error: null, deviceTaskId: null, ...plus,
  });
  const bien = (noms, title, priceXof, state, listings, updatedAt) => ({
    id: uid(), state, version: 1, title, priceXof, photos: (noms ?? []).map((nom) => ({ id: uid(), url: image(nom) })), listings,
    soldViaListingId: null, soldPriceXof: null, soldMarketplace: null, createdAt: updatedAt, updatedAt,
    description: '', category: 'realestate_rent', attributes: {},
  });
  const biens = new Map();
  const garder = (b) => (biens.set(b.id, b), b);
  const champ = (value, confidence = 0.9) => ({ value, confidence });
  const logement = (b, vente, rooms, area_sqm, floor, location, features, description) =>
    Object.assign(b, { category: vente ? 'realestate_sale' : 'realestate_rent', description, attributes: { rooms, area_sqm, floor, location, features } });
  const enLigne = (prix, jours) => [annonce('live', prix, { publishedAt: ilYA(jours) })];
  const villa = garder(logement(bien(['villa', 'salon2', 'cuisine2', 'chambre2'], '6 pièces à vendre, 320 m², Riviera Golf', '285000000.00', 'active', enLigne('285000000.00', 6), ilYA(0, 2)),
    true, '6', '320', '', 'Cocody, Riviera Golf', 'parking, security_guard, generator, air_conditioning',
    "Villa contemporaine avec piscine et jardin, dans une rue calme de la Riviera Golf. Séjour en double hauteur baigné de lumière, grande cuisine équipée ouverte sur le jardin, quatre chambres climatisées dont une suite. Garage pour deux voitures, groupe électrogène et gardien. Titre foncier disponible."));
  const plateau = garder(logement(bien(['terrasse2', 'salon3'], '4 pièces à louer, 140 m², Plateau', '850000.00', 'active', enLigne('850000.00', 3), ilYA(1, 3)),
    false, '4', '140', '8', 'Plateau', 'elevator, parking, balcony, air_conditioning',
    "Appartement traversant au huitième étage, avec une grande terrasse et une vue dégagée sur la lagune. Séjour lumineux, trois chambres, cuisine séparée. À deux pas des bureaux du Plateau."));
  garder(logement(bien(['chambre3'], '3 pièces à louer, 95 m², Marcory Zone 4', '600000.00', 'active', enLigne('600000.00', 19), ilYA(4)),
    false, '3', '95', '2', 'Marcory, Zone 4', 'balcony, security_guard, air_conditioning, furnished',
    "Trois pièces meublé dans une petite résidence gardée. Deux chambres climatisées, séjour avec balcon, commerces et restaurants à pied."));
  garder(logement(bien(['studio'], 'Studio à louer, 32 m², Yopougon', '120000.00', 'draft', [], ilYA(5)),
    false, '1', '32', '1', 'Yopougon, Maroc', 'air_conditioning', 'Studio lumineux avec parquet, coin nuit et coin salon, salle de bain privée.'));
  const vendu = garder(bien(['cuisine3'], '3 pièces à vendre, 88 m², Bingerville', '47500000.00', 'sold', [annonce('sold', '47500000.00', { publishedAt: ilYA(16), soldAt: ilYA(2) })], ilYA(9)));
  logement(vendu, true, '3', '88', '1', 'Bingerville', 'parking, balcony', 'Trois pièces neuf avec cuisine équipée, dans une résidence récente de Bingerville.');
  Object.assign(vendu, { soldViaListingId: vendu.listings[0].id, soldPriceXof: '47500000.00', soldMarketplace: 'coinafrique' });

  // ---- Objets (exemples)
  const partout = (prix, jours) => ['coinafrique', 'fbm'].map((marketplace) => annonce('live', prix, { marketplace, publishedAt: ilYA(jours) }));
  // L'objet que l'on va vendre (la page le choisit par le nom de la fenêtre) n'est pas déjà dans la liste.
  const aVendre = ['telephone', 'canape', 'fauteuil', 'tele', 'table', 'enceinte'].includes(window.name) ? window.name : 'telephone';
  const modeles = {};
  const objet = (nom, title, prix, category, condition, brand, description, state, listings, date) => {
    modeles[nom] = { title, prix, category, condition, brand, description };
    const b = Object.assign(bien([nom], title, prix, state, listings, date), { category, condition, brand, description });
    return nom === aVendre ? b : garder(b);
  };
  objet('telephone', 'iPhone 15 bleu, 128 Go', '320000.00', 'electronics', 'very_good', 'Apple',
    "iPhone 15 bleu, 128 Go, double appareil photo. Dos et contours sans rayure visible. Toujours porté avec une coque. Remise en main propre à Cocody Angré, essai possible sur place.", 'active', partout('320000.00', 1), ilYA(0, 0.2));
  objet('canape', 'Canapé en velours camel', '180000.00', 'furniture', 'very_good', null,
    "Canapé capitonné en velours camel, large et moelleux, vendu avec ses coussins. Très bon état, sans accroc. À récupérer à Cocody.", 'active', partout('180000.00', 1), ilYA(0, 0.5));
  objet('fauteuil', 'Fauteuil en velours moutarde', '95000.00', 'furniture', 'very_good', null,
    "Fauteuil en velours moutarde, structure en bois foncé. Très confortable, tissu sans accroc. À récupérer à Cocody.", 'active', partout('95000.00', 2), ilYA(0, 1));
  objet('tele', 'Télé 42 pouces, écran plat', '90000.00', 'electronics', 'very_good', null,
    "Télé écran plat 42 pouces avec son pied. Image nette, télécommande fournie. Le meuble n'est pas compris. Essai possible sur place.", 'active', enLigne('90000.00', 4), ilYA(0, 5));
  objet('table', 'Table en bois avec ses chaises', '160000.00', 'furniture', 'good', null,
    "Grande table en bois massif pour six personnes, avec ses chaises à assise grise. Quelques petites marques d'usage sur le plateau.", 'draft', [], ilYA(2));
  const enceintes = objet('enceinte', 'Enceinte en bois', '75000.00', 'electronics', 'good', null,
    "Enceinte avec côtés en bois, son chaud et puissant. Câble fourni.", 'sold',
    [annonce('sold', '75000.00', { marketplace: 'fbm', publishedAt: ilYA(8), soldAt: ilYA(2, 4) }), annonce('delisted', '75000.00', { publishedAt: ilYA(8), delistedAt: ilYA(2, 3) })], ilYA(2, 3));
  Object.assign(enceintes, { soldViaListingId: enceintes.listings[0].id, soldPriceXof: '70000.00', soldMarketplace: 'fbm' });

  // ---- Demandes de visite (exemples)
  const creneau = (jours, heure) => { const d = new Date(); d.setDate(d.getDate() + jours); d.setHours(heure, 0, 0, 0); return d.toISOString(); };
  const visite = (bienId, name, slotAt, state = 'asked') => ({ id: uid(), bienId, name, slotAt, state });
  const visites = [
    visite(villa.id, 'Awa K.', creneau(1, 10)), visite(villa.id, 'Serge D.', creneau(1, 17)), visite(villa.id, 'Mariam T.', creneau(2, 15), 'confirmed'),
    visite(plateau.id, 'Yann B.', creneau(1, 15)),
  ];
  const publique = ({ bienId: _, ...v }) => v;
  const avecDemandes = (b) => ({ ...b, visitRequests: visites.filter((v) => v.bienId === b.id && v.state === 'asked').length });

  const autour = (prix, part) => `${Math.round((prix * part) / 5000) * 5000}.00`;
  const brouillons = {
    logement: {
      title: '4 pièces à vendre, 140 m², Cocody Angré',
      description:
        "Séjour très lumineux avec de grandes fenêtres et une belle hauteur sous plafond. Parquet en bois, murs blancs, coin salon spacieux. Appartement en très bon état, prêt à habiter. Visite sur rendez-vous.",
      brand: null, category: 'realestate_sale', itemType: 'home', condition: 'very_good',
      attributes: { rooms: champ('4'), area_sqm: champ('140'), floor: champ('5'), location: champ('Cocody Angré'), features: champ('elevator, parking, balcony, security_guard, air_conditioning') },
      defects: [], price: '95000000.00',
      priceLadder: { quick: '95000000.00', market: '95000000.00', patient: '95000000.00', avgDaysToSell: null, confidence: 'low' },
      lowConfidenceFields: [], suggestedQuestion: null, etsyEligible: false,
    },
    objet: (({ title, prix, category, condition, brand, description }) => ({
      title, description, brand, category, itemType: aVendre, condition, attributes: {}, defects: [], price: prix,
      // Trois prix d'exemple, autour du prix du modèle.
      priceLadder: { quick: autour(prix, 0.9), market: prix, patient: autour(prix, 1.1), avgDaysToSell: null, confidence: 'medium' },
      lowConfidenceFields: [], suggestedQuestion: null, etsyEligible: false,
    }))(modeles[aVendre]),
  };
  const demandes = new Map();
  let credits = 5;
  let ville = 'Abidjan';

  const immobilier = (b) => String(b.category).startsWith('realestate');
  const fiche = (b, listing) => {
    const facebook = listing.marketplace === 'fbm';
    if (listing.state === 'delist_pending') return {
      id: listing.deviceTaskId, kind: 'assist_delist', state: 'created', expiresAt: ilYA(-7),
      payload: {
        deepLink: facebook ? 'https://www.facebook.com/marketplace/you/selling' : 'https://ci.coinafrique.com', clipboardText: '', photoIds: [],
        checklist: ['Ouvrez votre annonce', "Marquez-la comme vendue ou supprimez-la"],
      },
    };
    return {
      id: uid(), kind: 'assist_publish', state: 'created', expiresAt: ilYA(-7),
      payload: {
        deepLink: facebook ? 'https://www.facebook.com/marketplace/create/item' : 'https://ci.coinafrique.com',
        clipboardText: b.description,
        photoIds: b.photos.map((p) => p.id),
        checklist: facebook
          ? ['Ouvrez Facebook Marketplace', 'Collez chaque champ', 'Ajoutez les photos', "Publiez l'annonce"]
          : ['Ouvrez CoinAfrique et appuyez sur « Publier une annonce »', 'Choisissez la catégorie indiquée ici, puis la sous-catégorie la plus proche', 'Copiez chaque champ ici et collez-le dans CoinAfrique', 'Les photos sont dans votre galerie : ajoutez-les', "Publiez l'annonce"],
        copyFields: [
          { label: 'Titre', value: b.title }, { label: 'Description', value: b.description }, { label: 'Prix', value: String(Math.round(Number(b.priceXof))) },
        ],
        ...(facebook ? {} : { categorySteps: immobilier(b) ? ['Immobilier'] : b.category === 'electronics' ? ['Electronique'] : ['Pour la maison', 'Meubles'] }),
      },
    };
  };
  const trouver = (id) => { const b = biens.get(id); if (!b) throw [404, 'not_found']; return b; };
  const parAnnonce = (id) => { for (const b of biens.values()) { const l = b.listings.find((x) => x.id === id); if (l) return [b, l]; } throw [404, 'not_found']; };
  const touche = (b, plus) => Object.assign(b, plus, { version: b.version + 1, updatedAt: maintenant() });

  // ---- Les mêmes routes que le vrai serveur
  const routes = [
    ['GET', /^\/items$/, () => ({ data: [...biens.values()].map(avecDemandes).filter((b) => b.title).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), nextCursor: null })],
    ['POST', /^\/items$/, () => garder(bien(null, null, null, 'draft', [], maintenant()))],
    ['GET', /^\/items\/([^/]+)$/, (_, id) => avecDemandes(trouver(id))],
    ['GET', /^\/items\/([^/]+)\/visits$/, (_, id) => visites.filter((v) => v.bienId === id).sort((a, b) => a.slotAt.localeCompare(b.slotAt)).map(publique)],
    ['POST', /^\/items\/([^/]+)\/visits$/, (corps, id) => { const v = visite(trouver(id).id, corps.name, corps.slotAt); visites.push(v); return publique(v); }],
    ['POST', /^\/visits\/([^/]+)\/confirm$/, (_, id) => publique(Object.assign(visites.find((v) => v.id === id), { state: 'confirmed' }))],
    ['PATCH', /^\/items\/([^/]+)$/, (corps, id) => {
      const { version, ...champs } = corps; const b = trouver(id);
      if (champs.priceXof) b.listings.forEach((l) => { if (l.state === 'live') l.priceXof = champs.priceXof; });
      return touche(b, champs);
    }],
    ['POST', /^\/items\/([^/]+)\/photos$/, (corps, id) => {
      const photo = { id: uid(), position: corps.position ?? 0, status: 'awaiting_upload', url: null, processedUrl: null, width: null, height: null };
      const b = trouver(id); b.photos.push(photo); b.photos.sort((x, y) => x.position - y.position);
      return { photoId: photo.id, uploadUrl: `demo:${photo.id}`, requiredHeaders: {} };
    }],
    ['POST', /^\/items\/([^/]+)\/photos\/([^/]+)\/complete$/, (_, id, photoId) => Object.assign(trouver(id).photos.find((p) => p.id === photoId), { status: 'ready' })],
    ['POST', /^\/items\/([^/]+)\/draft$/, (corps, id) => { demandes.set(id, { debut: Date.now(), type: corps?.hint ? 'logement' : 'objet', jobId: uid() }); return { jobId: demandes.get(id).jobId, pollAfterMs: 400 }; }],
    ['GET', /^\/items\/([^/]+)\/draft$/, (_, id) => {
      const d = demandes.get(id); if (!d) throw [404, 'not_found'];
      const pret = Date.now() - d.debut > 1700;
      return { jobId: d.jobId, status: pret ? 'succeeded' : 'running', draft: pret ? brouillons[d.type] : null, failureCode: null, ...(pret ? {} : { pollAfterMs: 400 }) };
    }],
    ['GET', /^\/items\/([^/]+)\/destination-plan$/, (_, id) => ({
      coinafrique: { propose: true },
      facebook: immobilier(trouver(id)) ? [] : [{ destination: { id: 'fb-marketplace-ci', name: 'Facebook Marketplace', geoScope: 'national', members: null }, earliestPostAtMs: Date.now(), postLanguage: 'fr', missingRequiredFields: [], matchReasons: ['general_board', 'nationwide'] }],
      whatsApp: [], excluded: [], facebookVariantsNeeded: 0,
    })],
    ['POST', /^\/items\/([^/]+)\/publish$/, (corps, id) => {
      const b = trouver(id);
      const nouvelles = corps.targets.map((t) => annonce('publishing', t.priceXof ?? b.priceXof, { marketplace: t.marketplace }));
      touche(b, { state: 'listing', listings: nouvelles }); credits = Math.max(0, credits - 1);
      return { item: b, listings: nouvelles.map((l) => ({ marketplace: l.marketplace, listingId: l.id, status: 'awaiting_device', deviceTaskId: uid() })), creditsDebited: 1 };
    }],
    ['GET', /^\/items\/([^/]+)\/listings$/, (_, id) => trouver(id).listings],
    ['GET', /^\/listings\/([^/]+)\/device-task$/, (_, id) => fiche(...parAnnonce(id))],
    ['POST', /^\/listings\/([^/]+)\/confirm-device-task$/, (_, id) => {
      const [b, l] = parAnnonce(id);
      if (l.state === 'delist_pending') Object.assign(l, { state: 'delisted', delistedAt: maintenant() });
      else { Object.assign(l, { state: 'live', publishedAt: maintenant() }); touche(b, { state: 'active' }); }
      return { listing: l };
    }],
    ['POST', /^\/items\/([^/]+)\/delist$/, (_, id) => {
      const b = trouver(id); b.listings.forEach((l) => Object.assign(l, { state: 'delisted', delistedAt: maintenant() }));
      touche(b, { state: 'delisted' }); return { listings: b.listings };
    }],
    ['POST', /^\/items\/([^/]+)\/mark-sold$/, (corps, id) => {
      const b = trouver(id); const l = b.listings.find((x) => x.id === corps?.listingId) ?? b.listings.find((x) => x.state === 'live') ?? b.listings[0];
      b.listings.forEach((x) => Object.assign(x, x === l ? { state: 'sold', soldAt: maintenant() } : { state: 'delist_pending', deviceTaskId: uid() }));
      touche(b, { state: 'sold', soldViaListingId: l?.id ?? null, soldPriceXof: corps?.salePriceXof ?? b.priceXof, soldMarketplace: l?.marketplace ?? null });
      return { item: b, outcome: 'accepted', delistCount: b.listings.length - 1 };
    }],
    ['GET', /^\/items\/([^/]+)\/sale-receipt$/, (_, id) => {
      const b = trouver(id); const l = b.listings.find((x) => x.state === 'sold');
      return { itemId: b.id, title: b.title, soldMarketplace: b.soldMarketplace, salePriceXof: b.soldPriceXof, soldAt: l?.soldAt ?? b.updatedAt, firstSale: false,
        delists: b.listings.filter((x) => x !== l).map((x) => ({ listingId: x.id, marketplace: x.marketplace, phase: x.state === 'delist_pending' ? 'needs_confirmation' : 'removed', removedAt: x.delistedAt, deviceTaskId: x.state === 'delist_pending' ? x.deviceTaskId : null })) };
    }],
    ['GET', /^\/credits$/, () => ({ balance: credits, ledger: { data: [], nextCursor: null }, unlimitedTierId: null })],
    ['GET', /^\/me$/, () => ({ id: 'demo', email: 'demo@suuko.example', locale: 'fr-CI', country: 'CI', city: ville, plan: 'free', creditBalance: credits })],
    ['POST', /^\/me\/city$/, (corps) => ({ city: (ville = corps.city) })],
    ['POST', /^\/me\/export$/, () => ({ jobId: uid(), status: 'queued', etaHours: 24 })],
    ['DELETE', /^\/me$/, () => ({ purgeDeadline: ilYA(-30) })],
    ['GET', /^\/destinations$/, () => []],
  ];
  const vraiFetch = window.fetch.bind(window);
  window.fetch = async (entree, options = {}) => {
    const url = String(entree?.url ?? entree);
    const racine = 'https://demo.invalid/v1';
    // L'application vérifie sa connexion à la racine du site, qui n'existe pas chez l'hébergeur.
    if (options.method === 'HEAD') return new Response(null, { status: 200 });
    if (!url.startsWith(racine)) return vraiFetch(entree, options);
    const chemin = url.slice(racine.length).split('?')[0];
    await new Promise((r) => setTimeout(r, 180 + Math.random() * 160));
    const reponse = (status, corps) => new Response(JSON.stringify(corps), { status, headers: { 'Content-Type': 'application/json' } });
    for (const [methode, forme, faire] of routes) {
      const m = methode === (options.method ?? 'GET') && forme.exec(chemin);
      if (!m) continue;
      try { return reponse(200, faire(options.body ? JSON.parse(options.body) : undefined, ...m.slice(1).map(decodeURIComponent))); }
      catch (e) { if (!Array.isArray(e)) throw e; return reponse(e[0], { error: { code: e[1], message: e[1], requestId: 'demo' } }); }
    }
    console.warn('[démo] route absente', options.method ?? 'GET', chemin);
    return reponse(404, { error: { code: 'not_found', message: 'demo', requestId: 'demo' } });
  };

  window.SUUKO_DEMO = {
    aVendre,
    image,
    photoEnvoyee(url, uri) { for (const b of biens.values()) for (const p of b.photos) if (url === `demo:${p.id}`) p.url = uri; },
  };

  // ---- Les liens vers d'autres sites : la démo le dit, au lieu de quitter l'écran.
  let effacer;
  window.open = (adresse) => {
    const site = String(adresse).includes('wa.me') ? "WhatsApp s'ouvre ici avec votre message."
      : String(adresse).includes('coinafrique') ? "CoinAfrique s'ouvre ici, prêt à recevoir l'annonce."
      : String(adresse).includes('facebook') ? "Facebook s'ouvre ici, prêt à recevoir l'annonce." : "cette page s'ouvre ici.";
    let bulle = document.getElementById('demo-bulle');
    if (!bulle) { bulle = document.createElement('div'); bulle.id = 'demo-bulle'; bulle.setAttribute('role', 'status'); document.body.append(bulle); }
    bulle.textContent = `Dans la vraie application, ${site}`; bulle.style.opacity = 1;
    clearTimeout(effacer); effacer = setTimeout(() => { bulle.style.opacity = 0; }, 3200);
    return null;
  };

  // Sur un téléphone en Wi-Fi local (http), le navigateur retire ces deux fonctions.
  if (!crypto.randomUUID) crypto.randomUUID = uid;
  if (!crypto.subtle) Object.defineProperty(crypto, 'subtle', { value: { digest: async () => new ArrayBuffer(32) } });
})();
