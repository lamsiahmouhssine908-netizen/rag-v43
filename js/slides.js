const pages = [
  [
    1,
    "cover",
    "<header><div data-id=\"0\" class=\"line title\"><em>RAG</em> (Retrieval-Augmented Generation) : support de cours</div><div data-id=\"1\" class=\"line sub\">Support écrit reprenant tout le contenu de la présentation (21 slides), partie par partie : définitions, méthodes, exemples et chiffres clés.</div></header><div class=\"island\"><div class=\"view\"></div></div><div class=\"tile t8\"><img data-p=\"8\" alt=\"\" draggable=\"false\"></div><div class=\"tile t0\"><img data-p=\"0\" alt=\"\" draggable=\"false\"></div><div class=\"tile t4\"><img data-p=\"4\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    1,
    "plan dark",
    "<div class=\"feature\"><header><div data-id=\"2\" class=\"line title\"><em>Plan</em> du document</div></header><div data-id=\"3\" class=\"line \"><b>1. Pourquoi le RAG aide les LLM </b> :  limites d’un LLM seul, définition, architecture globale</div><div data-id=\"4\" class=\"line \"><b>2. Document chunking </b> :  principe, les 4 stratégies</div><div data-id=\"5\" class=\"line \"><b>3. Embeddings </b> :  intuition, recherche sémantique, pièges à éviter</div><div data-id=\"6\" class=\"line \"><b>4. Bases vectorielles </b> :  contenu stocké, index HNSW, comparatif des 4 outils</div><div data-id=\"7\" class=\"line \"><b>5. Recherche par similarité </b> :  similarité cosinus, Top-K et seuil</div><div data-id=\"8\" class=\"line \"><b>6. Retrieval et answering </b> :  retrieval, prompt, garde-fous, cas pratique, évaluation RAGAS</div></div><div class=\"launch\"><div class=\"tile t1\"><img data-p=\"1\" alt=\"\" draggable=\"false\"></div><div class=\"tile t3\"><img data-p=\"3\" alt=\"\" draggable=\"false\"></div><div class=\"tile t5\"><img data-p=\"5\" alt=\"\" draggable=\"false\"></div><div class=\"tile t0\"><img data-p=\"0\" alt=\"\" draggable=\"false\"></div><div class=\"tile t8\"><img data-p=\"8\" alt=\"\" draggable=\"false\"></div><div class=\"tile t4\"><img data-p=\"4\" alt=\"\" draggable=\"false\"></div><div class=\"tile t7\"><img data-p=\"7\" alt=\"\" draggable=\"false\"></div><div class=\"tile t6\"><img data-p=\"6\" alt=\"\" draggable=\"false\"></div><div class=\"tile t2\"><img data-p=\"2\" alt=\"\" draggable=\"false\"></div></div>"
  ],
  [
    2,
    "chapter mint",
    "<div class=\"feature\"><header><div data-id=\"9\" class=\"line title\">1. Pourquoi le <em>RAG</em> aide les LLM</div><div data-id=\"10\" class=\"line sub\">Le RAG connecte un LLM à des connaissances externes pour produire des réponses exactes, à jour et vérifiables.</div></header></div><div class=\"tile t4\"><img data-p=\"4\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    2,
    "track dark",
    "<div class=\"feature\"><header><div data-id=\"11\" class=\"line title\">1.1 Limites d'un <em>LLM</em> seul</div><div data-id=\"12\" class=\"line sub\">Un LLM classique fonctionne comme un examen à livre fermé : il dépend uniquement de sa mémoire d'entraînement.</div></header></div><div class=\"stack\"><article class=\"focus pill\"><img data-p=\"1\" alt=\"\" draggable=\"false\"><div data-id=\"13\" class=\"line \">▪  Connaissances limitées et figées</div></article><article class=\"focus pill\"><img data-p=\"6\" alt=\"\" draggable=\"false\"><div data-id=\"14\" class=\"line \">▪  Hallucinations</div></article><article class=\"focus pill\"><img data-p=\"2\" alt=\"\" draggable=\"false\"><div data-id=\"15\" class=\"line \">▪  Accès limité aux données privées</div></article><article class=\"focus pill\"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"16\" class=\"line \">▪  Manque de contexte précis</div></article></div>"
  ],
  [
    3,
    "track",
    "<div class=\"feature\"><header><div data-id=\"17\" class=\"line title\">1.2 <em>Définition</em></div><div data-id=\"18\" class=\"line sub\">Le RAG consiste à chercher d'abord les bons passages dans les documents, puis à les donner au LLM pour qu'il réponde.</div></header><div data-id=\"19\" class=\"line lead\">▪  Le RAG en 3 étapes :</div></div><div class=\"stack\"><article class=\"focus pill\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"20\" class=\"line \"><b>•  1. Retrieval</b> : Chercher les passages utiles dans les documents</div></article><article class=\"focus pill\"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"21\" class=\"line \"><b>•  2. Augmentation</b> : Ajouter ces passages à la question</div></article><article class=\"focus pill\"><img data-p=\"4\" alt=\"\" draggable=\"false\"><div data-id=\"22\" class=\"line \"><b>•  3. Generation</b> : Le LLM répond à partir de ces passages</div></article></div>"
  ],
  [
    3,
    "benefits dark mint",
    "<div class=\"tile t4\"><img data-p=\"4\" alt=\"\" draggable=\"false\"></div><div data-id=\"23\" class=\"line quote\"><b>▪  Bénéfices</b> : données privées exploitables, connaissances mises à jour sans ré-entraînement, réduction drastique des hallucinations, sources citables.</div>"
  ],
  [
    4,
    "pipeline flow38",
    "<header><div data-id=\"24\" class=\"line title\">1.3 <em>Architecture</em> globale</div><div data-id=\"25\" class=\"line sub\">Le pipeline complet comporte deux phases.</div></header><div data-id=\"26\" class=\"line lead\"><b>▪  Phase 1</b> : indexation (en amont, offline). Réalisée une seule fois, ou lors des mises à jour.</div><div class=\"grid \"><article class=\"focus \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"27\" class=\"line \">•  Documents bruts (PDF, pages web, fichiers texte)</div></article><article class=\"focus \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"28\" class=\"line \"><b>•  Document chunking</b> : découpage en petits passages</div></article><article class=\"focus \"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"29\" class=\"line \"><b>•  Embeddings</b> : chaque chunk devient un vecteur</div></article><article class=\"focus \"><img data-p=\"2\" alt=\"\" draggable=\"false\"><div data-id=\"30\" class=\"line \"><b>•  Vector database</b> : stockage des vecteurs, du texte et des métadonnées</div></article></div>"
  ],
  [
    4,
    "track dark mint",
    "<div class=\"feature\"><div data-id=\"31\" class=\"line title\">▪  Phase 2 : <em>requête</em> (temps réel, online). Exécutée à chaque question.</div><div class=\"tile t5\"><img data-p=\"5\" alt=\"\" draggable=\"false\"></div></div><div class=\"stack\"><article class=\"focus pill\"><div data-id=\"32\" class=\"line \">•  Question de l'utilisateur en langage naturel</div></article><article class=\"focus pill\"><div data-id=\"33\" class=\"line \">•  Embedding de la requête, avec le même modèle que pour l'indexation</div></article><article class=\"focus pill\"><div data-id=\"34\" class=\"line \"><b>•  Similarity search</b> : cosinus et Top-K dans la base vectorielle</div></article><article class=\"focus pill\"><div data-id=\"35\" class=\"line \"><b>•  Retrieval et prompt</b> : filtrage, reranking, puis question + contexte</div></article><article class=\"focus pill\"><div data-id=\"36\" class=\"line \"><b>•  LLM</b> : réponse fidèle avec citations [Doc, Page]</div></article></div>"
  ],
  [
    5,
    "chapter campus",
    "<div class=\"feature\"><header><div data-id=\"37\" class=\"line title\">2. Document <em>chunking</em></div><div data-id=\"38\" class=\"line sub\">Le chunking découpe les documents sources en petits passages cohérents avant de les vectoriser.</div></header></div><div class=\"tile t3\"><img data-p=\"3\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    5,
    "track",
    "<div class=\"feature\"><header><div data-id=\"39\" class=\"line title\">2.1 <em>Principe</em> et utilité</div><div data-id=\"40\" class=\"line sub\">Un chunk est un petit morceau de document.</div></header><div data-id=\"41\" class=\"line lead\">▪  Pourquoi découper :</div></div><div class=\"stack\"><article class=\"focus pill\"><img data-p=\"0\" alt=\"\" draggable=\"false\"><div data-id=\"42\" class=\"line \">•  Limites de lecture.</div></article><article class=\"focus pill\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"43\" class=\"line \">•  Recherche plus précise.</div></article><article class=\"focus pill\"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"44\" class=\"line \">•  Sens mieux représenté.</div></article></div>"
  ],
  [
    6,
    "pair dark",
    "<header><div data-id=\"45\" class=\"line title\">2.2 Les 4 <em>stratégies</em></div></header><div class=\"grid \"><article class=\"focus unit \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"46\" class=\"line lead\"><b>▪  Fixed-size (+ overlap)</b> : coupe tous les N mots ou tokens, sans regarder le contenu.</div><div data-id=\"47\" class=\"line \"><b>•  Avantage</b> : simple, déterministe et très rapide.</div><div data-id=\"48\" class=\"line \"><b>•  Inconvénient</b> : peut couper les phrases ; l'overlap limite la perte de sens.</div></article><article class=\"focus unit soft\"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"49\" class=\"line lead\"><b>▪  Recursive</b> : coupe d'abord par paragraphe, puis par phrase, puis par mot, jusqu'à respecter la taille max.</div><div data-id=\"50\" class=\"line \"><b>•  Avantage</b> : respecte la structure naturelle du texte.</div><div data-id=\"51\" class=\"line \"><b>•  Inconvénient</b> : ne comprend pas le sens, peut mélanger deux sujets proches.</div></article></div>"
  ],
  [
    7,
    "pair spread",
    "<div class=\"grid \"><article class=\"focus unit contrast\"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"52\" class=\"line lead\"><b>▪  Sémantique</b> : coupe quand le sujet change.</div><div data-id=\"53\" class=\"line \"><b>•  Avantage</b> : un seul thème cohérent par chunk.</div><div data-id=\"54\" class=\"line \"><b>•  Inconvénient</b> : plus coûteux en calcul, seuil à régler.</div></article><article class=\"focus unit \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"55\" class=\"line lead\"><b>▪  Par structure</b> : coupe selon les titres et sections du document.</div><div data-id=\"56\" class=\"line \"><b>•  Avantage</b> : chunks complets, titres conservés en métadonnées.</div><div data-id=\"57\" class=\"line \"><b>•  Inconvénient</b> : exige un document bien structuré.</div></article></div>"
  ],
  [
    8,
    "chapter dark mint",
    "<div class=\"feature\"><header><div data-id=\"58\" class=\"line title\">3. <em>Embeddings</em></div></header><div data-id=\"59\" class=\"line lead\">C’est quoi un Embedding ? L’intuition mathématique</div><div data-id=\"60\" class=\"line sub\">Transformer un texte en un vecteur de caractéristiques chiffrées.</div></div><div class=\"cloud\"><div class=\"tile t7\"><img data-p=\"7\" alt=\"\" draggable=\"false\"></div></div>"
  ],
  [
    8,
    "chapter idea39 mint",
    "<div class=\"feature\"><div data-id=\"61\" class=\"line eyebrow39\">Idées clés :</div><div class=\"line concept39\" data-id=\"62\"><b>•  Du texte aux nombres :</b><span> un ordinateur ne calcule pas avec des lettres, mais avec des valeurs numériques.</span></div></div><div class=\"tile t1\"><img data-p=\"1\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    9,
    "table dark",
    "<header><div data-id=\"66\" class=\"line title\">Exemple simplifié à <em>4 dimensions</em> (traits sémantiques) :</div></header><table><tr class=\"focus\"><td><div data-id=\"67\" class=\"line \">Mot / Texte</div></td><td><div data-id=\"68\" class=\"line \"><b>Dim 1</b> : Royauté</div></td><td><div data-id=\"69\" class=\"line \"><b>Dim 2</b> : Humain</div></td><td><div data-id=\"70\" class=\"line \"><b>Dim 3</b> : Féminin</div></td><td><div data-id=\"71\" class=\"line \"><b>Dim 4</b> : Fruit</div></td></tr><tr class=\"focus\"><td><div data-id=\"72\" class=\"line \">Roi</div></td><td><div data-id=\"73\" class=\"line \">0.95</div></td><td><div data-id=\"74\" class=\"line \">0.92</div></td><td><div data-id=\"75\" class=\"line \">0.02</div></td><td><div data-id=\"76\" class=\"line \">0.01</div></td></tr><tr class=\"focus\"><td><div data-id=\"77\" class=\"line \">Reine</div></td><td><div data-id=\"78\" class=\"line \">0.94</div></td><td><div data-id=\"79\" class=\"line \">0.91</div></td><td><div data-id=\"80\" class=\"line \">0.96</div></td><td><div data-id=\"81\" class=\"line \">0.01</div></td></tr><tr class=\"focus\"><td><div data-id=\"82\" class=\"line \">Homme</div></td><td><div data-id=\"83\" class=\"line \">0.05</div></td><td><div data-id=\"84\" class=\"line \">0.95</div></td><td><div data-id=\"85\" class=\"line \">0.03</div></td><td><div data-id=\"86\" class=\"line \">0.01</div></td></tr><tr class=\"focus\"><td><div data-id=\"87\" class=\"line \">Femme</div></td><td><div data-id=\"88\" class=\"line \">0.05</div></td><td><div data-id=\"89\" class=\"line \">0.94</div></td><td><div data-id=\"90\" class=\"line \">0.97</div></td><td><div data-id=\"91\" class=\"line \">0.01</div></td></tr><tr class=\"focus\"><td><div data-id=\"92\" class=\"line \">Pomme</div></td><td><div data-id=\"93\" class=\"line \">0.01</div></td><td><div data-id=\"94\" class=\"line \">0.00</div></td><td><div data-id=\"95\" class=\"line \">0.05</div></td><td><div data-id=\"96\" class=\"line \">0.98</div></td></tr></table><div data-id=\"97\" class=\"line sub\">Note : Ces dimensions ne sont pas choisies à la main ; le réseau de neurones les apprend automatiquement sur des milliards de textes.</div>"
  ],
  [
    9,
    "chapter idea39 reverse39",
    "<div class=\"feature\"><div class=\"line concept39\" data-id=\"64\"><b>•  Calcul du sens :</b><span> les relations de sens deviennent des opérations géométriques (ex. Roi - Homme + Femme ≈ Reine).</span></div></div><div class=\"tile t7\"><img data-p=\"7\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    9,
    "chapter idea39 dark",
    "<div class=\"feature\"><div class=\"line concept39\" data-id=\"65\"><b>•  En pratique (LLM) :</b><span> entre 384 et 3 072 dimensions, calculées sur des chunks entiers (phrases / paragraphes).</span></div></div><div class=\"tile t0\"><img data-p=\"0\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    9,
    "chapter idea39 mint reverse39",
    "<div class=\"feature\"><div class=\"line concept39\" data-id=\"63\"><b>•  Traits sémantiques :</b><span> chaque concept est représenté par des scores appris automatiquement par le modèle.</span></div></div><div class=\"tile t8\"><img data-p=\"8\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    10,
    "pair",
    "<header><div data-id=\"98\" class=\"line title\">Pourquoi la recherche par <em>mots-clés</em> (SQL / BM25) ne suffit pas</div><div data-id=\"99\" class=\"line sub\">Passer de la correspondance exacte (lexicale) à la compréhension du sens (sémantique).</div></header><div class=\"grid \"><article class=\"focus unit contrast\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"100\" class=\"line lead\">Approche classique (Lexicale — SQL / BM25) :</div><div data-id=\"101\" class=\"line \">•  Aveugle aux synonymes.</div><div data-id=\"102\" class=\"line \">•  Piégée par les homonymes (absence de contexte).</div><div data-id=\"103\" class=\"line \">•  Sensible aux reformulations entre la question et le chunk.</div></article><article class=\"focus unit \"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"104\" class=\"line lead\">Approche Embeddings (Sémantique — Vectorielle) :</div><div data-id=\"105\" class=\"line \">•  Regroupe les synonymes dans une même zone de sens.</div><div data-id=\"106\" class=\"line \">•  Analyse le contexte global grâce aux mots voisins.</div><div data-id=\"107\" class=\"line \">•  Supporte la recherche multilingue.</div></article></div>"
  ],
  [
    11,
    "pipeline dark flow38",
    "<header><div data-id=\"108\" class=\"line title\">Comment naît un <em>Embedding</em> et quels pièges éviter</div><div data-id=\"109\" class=\"line sub\">Du texte brut au vecteur normalisé, et les 3 règles clés en production.</div></header><div data-id=\"110\" class=\"line lead\">Pipeline interne (4 étapes) :</div><div class=\"grid \"><article class=\"focus \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"111\" class=\"line \"><b>•  Entrée</b> : Chunk de texte.</div></article><article class=\"focus \"><img data-p=\"1\" alt=\"\" draggable=\"false\"><div data-id=\"112\" class=\"line \"><b>•  Tokenisation &amp; Transformer</b> : découpage en sous-mots et analyse par attention.</div></article><article class=\"focus \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"113\" class=\"line \"><b>•  Pooling &amp; Normalisation L2</b> : fusion en un vecteur unique de norme 1.</div></article><article class=\"focus \"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"114\" class=\"line \"><b>•  Sortie</b> : Vecteur dense prêt pour la similarité cosinus.</div></article></div>"
  ],
  [
    11,
    "track",
    "<div class=\"feature\"><header><div data-id=\"115\" class=\"line title\">3 <em>pièges</em> critiques à éviter :</div></header><div class=\"tile t1\"><img data-p=\"1\" alt=\"\" draggable=\"false\"></div></div><div class=\"stack\"><article class=\"focus pill\"><div data-id=\"116\" class=\"line \"><b>•  Cohérence du modèle</b> : utiliser exactement le même modèle à l’indexation et à la requête.</div></article><article class=\"focus pill\"><div data-id=\"117\" class=\"line \"><b>•  Taille des chunks</b> : ne jamais dépasser la limite de tokens du modèle (risque de troncature silencieuse).</div></article><article class=\"focus pill\"><div data-id=\"118\" class=\"line \"><b>•  Références exactes</b> : combiner avec du BM25 (Hybrid Search) pour ne pas rater les codes ou identifiants précis.</div></article></div>"
  ],
  [
    12,
    "chapter dark",
    "<div class=\"feature\"><header><div data-id=\"119\" class=\"line title\">4. Bases <em>vectorielles</em> (Vector Databases)</div><div data-id=\"120\" class=\"line sub\">Une base vectorielle stocke les vecteurs avec leur texte et leurs métadonnées pour retrouver presque instantanément les plus proches d'une question ; SQL, lui, filtre des valeurs exactes.</div></header></div><div class=\"tile t2\"><img data-p=\"2\" alt=\"\" draggable=\"false\"></div>"
  ],
  [
    12,
    "quad",
    "<header><div data-id=\"121\" class=\"line title\">4.1 Ce que l'on stocke pour chaque <em>chunk</em></div></header><div class=\"grid \"><article class=\"focus \"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"122\" class=\"line \"><b>▪  Vecteur (embedding)</b> : liste de nombres utilisée pour calculer la proximité.</div></article><article class=\"focus \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"123\" class=\"line \"><b>▪  Texte brut (chunk)</b> : passage d'origine en clair envoyé au LLM.</div></article><article class=\"focus \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"124\" class=\"line \"><b>▪  Métadonnées</b> : attributs structurés pour filtrer avant ou après la recherche.</div></article><article class=\"focus \"><img data-p=\"1\" alt=\"\" draggable=\"false\"><div data-id=\"125\" class=\"line \"><b>▪  Identifiant (id)</b> : identifiant unique pour tracer, mettre à jour ou supprimer le chunk.</div></article></div>"
  ],
  [
    13,
    "track mint dark",
    "<div class=\"feature\"><header><div data-id=\"126\" class=\"line title\">4.2 Accélérer la recherche : l'index <em>HNSW</em></div></header><div class=\"cloud\"><div class=\"tile t7\"><img data-p=\"7\" alt=\"\" draggable=\"false\"></div></div></div><div class=\"grid \"><article class=\"focus \"><div data-id=\"127\" class=\"line \"><b>▪  Sans index (recherche linéaire)</b> : comparaison séquentielle avec tous les vecteurs.</div></article><article class=\"focus soft\"><div data-id=\"128\" class=\"line lead\"><b>▪  Avec index (graphe HNSW)</b> : navigation rapide de voisin en voisin vers la question.</div><div data-id=\"129\" class=\"line \"><b>•  Avantage</b> : très rapide, quelques sauts au lieu de tout scanner.</div><div data-id=\"130\" class=\"line \"><b>•  Inconvénient</b> : recherche approximative (ANN), le vrai plus proche voisin peut être raté.</div></article></div>"
  ],
  [
    14,
    "quad",
    "<header><div data-id=\"131\" class=\"line title\">4.3 Comparatif des <em>4 outils</em></div></header><div class=\"grid \"><article class=\"focus \"><img data-p=\"1\" alt=\"\" draggable=\"false\"><div data-id=\"132\" class=\"line \"><b>▪  FAISS</b> : bibliothèque locale (Meta), très rapide et gratuite, mais stocke uniquement les vecteurs (gros volumes locaux).</div></article><article class=\"focus \"><img data-p=\"2\" alt=\"\" draggable=\"false\"><div data-id=\"133\" class=\"line \"><b>▪  Chroma</b> : base locale légère et gratuite, stocke vecteurs + texte + métadonnées, idéale pour prototypes et projets étudiants.</div></article><article class=\"focus \"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"134\" class=\"line \"><b>▪  Qdrant</b> : base serveur/cloud haute performance avec filtres avancés, adaptée aux applications d'entreprise en production.</div></article><article class=\"focus \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"135\" class=\"line \"><b>▪  Pinecone</b> : service cloud entièrement géré, sans maintenance ni équipe dédiée, mais payant et hébergé chez un tiers.</div></article></div>"
  ],
  [
    15,
    "track dark mint",
    "<div class=\"feature\"><header><div data-id=\"136\" class=\"line title\">5. Recherche par <em>similarité</em> (Similarity Search)</div></header><div data-id=\"137\" class=\"line lead\">5.1 Étapes et similarité cosinus</div><div class=\"tile t7\"><img data-p=\"7\" alt=\"\" draggable=\"false\"></div></div><div class=\"stack\"><article class=\"focus pill\"><img data-p=\"6\" alt=\"\" draggable=\"false\"><div data-id=\"138\" class=\"line \">▪  La question est transformée en vecteur q.</div></article><article class=\"focus pill\"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"139\" class=\"line \">▪  Elle est comparée géométriquement aux vecteurs d de la base (via l'index HNSW).</div></article><article class=\"focus pill\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"140\" class=\"line \">▪  Les vecteurs les plus proches correspondent aux passages les plus pertinents.</div></article></div>"
  ],
  [
    15,
    "formula",
    "<div data-id=\"141\" class=\"line title\">▪  Similarité cosinus : mesure l'angle θ entre q et d : <em>cos(θ)</em> = (q · d) / (‖q‖ · ‖d‖).</div><div class=\"grid \"><article class=\"focus contrast\"><div data-id=\"142\" class=\"line \"><b>▪  Un angle θ faible donne un cos(θ) proche de 1</b> : même thème.</div></article><article class=\"focus \"><div data-id=\"143\" class=\"line \">▪  Avec la normalisation L2 (‖q‖ = ‖d‖ = 1), le calcul se réduit à un simple produit scalaire, très rapide.</div></article></div>"
  ],
  [
    16,
    "pipeline",
    "<header><div data-id=\"144\" class=\"line title\">5.2 <em>Top-K</em> et seuil de similarité</div><div data-id=\"145\" class=\"line sub\">On classe les passages par score décroissant et on garde les K meilleurs (exemple : K = 3 et seuil = 0,45) :</div></header><div class=\"grid \"><article class=\"focus \"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"146\" class=\"line \"><b>▪  Paramètre K</b> : nombre maximal de passages transmis à l'étape suivante, typiquement 3 à 5.</div></article><article class=\"focus \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"147\" class=\"line \"><b>▪  K trop petit</b> : risque d'information manquante ou de réponse incomplète.</div></article><article class=\"focus \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"148\" class=\"line \"><b>▪  K trop grand</b> : ajoute du bruit, augmente le coût en tokens et la latence.</div></article></div>"
  ],
  [
    17,
    "track dark",
    "<div class=\"feature\"><header><div data-id=\"149\" class=\"line title\">6. <em>Retrieval</em> et answering</div></header><div data-id=\"150\" class=\"line lead\"><b>Retrieval</b> : filtrer, combiner et ré-ordonner</div><div data-id=\"151\" class=\"line sub\">Extraire uniquement le contexte pertinent pour le LLM.</div></div><div class=\"grid \"><article class=\"focus \"><div data-id=\"152\" class=\"line lead\">Techniques de Retrieval :</div><div data-id=\"153\" class=\"line \">•  Query Rewriting</div><div data-id=\"154\" class=\"line \">•  Pre-filtering (métadonnées)</div><div data-id=\"155\" class=\"line \">•  Hybrid Search (Embeddings + BM25)</div><div data-id=\"156\" class=\"line \">•  Reranking (Top-20 → Top-3)</div></article><article class=\"focus soft\"><div data-id=\"157\" class=\"line lead\">Pourquoi limiter le contexte ?</div><div data-id=\"158\" class=\"line \">•  Fenêtre de contexte limitée</div><div data-id=\"159\" class=\"line \">•  Coût et temps de réponse</div><div data-id=\"160\" class=\"line \">•  Phénomène « Lost in the Middle »</div></article></div>"
  ],
  [
    18,
    "pair",
    "<header><div data-id=\"161\" class=\"line title\">Construction du <em>Prompt</em> envoyé au LLM</div><div data-id=\"162\" class=\"line sub\">L’étape « Augmented » : structurer consignes, preuves et question.</div></header><div class=\"grid \"><article class=\"focus unit \"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"163\" class=\"line lead\">Structure du prompt :</div><div data-id=\"164\" class=\"line \">•  Instruction système (garde-fous)</div><div data-id=\"165\" class=\"line \">•  Contexte récupéré (chunks + métadonnées)</div><div data-id=\"166\" class=\"line \">•  Question utilisateur</div></article><article class=\"focus unit contrast\"><img data-p=\"0\" alt=\"\" draggable=\"false\"><div data-id=\"167\" class=\"line lead\">Bonnes pratiques :</div><div data-id=\"168\" class=\"line \">•  Température basse (0.0 – 0.2)</div><div data-id=\"169\" class=\"line \">•  Ordre stratégique des chunks</div><div data-id=\"170\" class=\"line \">•  Métadonnées injectées (fichier, page)</div></article></div>"
  ],
  [
    19,
    "track dark mint",
    "<div class=\"feature\"><header><div data-id=\"171\" class=\"line title\">Génération de la réponse : <em>3 garde-fous</em> indispensables</div><div data-id=\"172\" class=\"line sub\">Garantir la fiabilité factuelle et gérer le hors-sujet.</div></header><div data-id=\"173\" class=\"line lead\"><b>•  Principe</b> : s’appuyer uniquement sur le contexte fourni.</div><div class=\"tile t3\"><img data-p=\"3\" alt=\"\" draggable=\"false\"></div></div><div class=\"stack\"><article class=\"focus pill\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"174\" class=\"line \">•  1. Seuil de similarité (Cutoff) — bloquer le hors-sujet</div></article><article class=\"focus pill\"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"175\" class=\"line \">•  2. Citations &amp; Vérifiabilité — renvois [Doc, Page]</div></article><article class=\"focus pill\"><img data-p=\"2\" alt=\"\" draggable=\"false\"><div data-id=\"176\" class=\"line \">•  3. Priorité au contexte interne — primer sur la mémoire du LLM</div></article></div>"
  ],
  [
    20,
    "chapter campus case33",
    "<div class=\"feature\"><header><div data-id=\"177\" class=\"line title\"><span style=\"white-space:nowrap\">Cas pratique :</span> <em>Assistant</em> documentaire d’entreprise</div><div data-id=\"178\" class=\"line sub\">Retrouver la bonne information dans des milliers de documents, sources à l’appui.</div></header></div><div class=\"tile t0\"><img data-p=\"0\" alt=\"\" draggable=\"false\"></div><div class=\"island\"><div class=\"view\"></div></div>"
  ],
  [
    20,
    "pair spread",
    "<div class=\"grid \"><article class=\"focus unit contrast\"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"179\" class=\"line lead\">1. Le problème</div><div data-id=\"180\" class=\"line \"><b>•  Des milliers de documents dispersés</b> : procédures, contrats, notes internes, manuels.</div><div data-id=\"181\" class=\"line \">•  La recherche par mots-clés rate les synonymes et les reformulations.</div><div data-id=\"182\" class=\"line \">•  Les employés perdent du temps, ou répondent de mémoire (risque d’erreur).</div></article><article class=\"focus unit \"><img data-p=\"4\" alt=\"\" draggable=\"false\"><div data-id=\"183\" class=\"line lead\">2. La solution RAG</div><div data-id=\"184\" class=\"line \"><b>•  Indexation (offline)</b> : Documents internes découpés, vectorisés et stockés avec métadonnées (service, type, date, version)</div><div data-id=\"185\" class=\"line \"><b>•  Requête (online)</b> : Chaque question retrouve les passages utiles, puis le LLM répond avec ses sources</div></article></div>"
  ],
  [
    20,
    "query dark mint",
    "<header><div data-id=\"186\" class=\"line title\">3. Parcours d’une <em>question</em></div></header><div class=\"chat\"><div data-id=\"187\" class=\"line \"><b>•  Exemple</b> : « Combien de jours de télétravail par semaine ? »</div><button class=\"send\" aria-label=\"Suivant\"></button></div><i class=\"pointer\"></i>"
  ],
  [
    20,
    "journey dark mint",
    "<div class=\"stack\"><article class=\"focus pill\"><img data-p=\"7\" alt=\"\" draggable=\"false\"><div data-id=\"188\" class=\"line \"><b>•  Question &amp; Embedding</b> : encodage de la question + filtre métadonnées (service = RH, version en vigueur)</div></article><article class=\"focus pill\"><img data-p=\"5\" alt=\"\" draggable=\"false\"><div data-id=\"189\" class=\"line \"><b>•  Retrieval &amp; Rerank</b> : Top-K, reranking, rejet des passages sous le seuil de similarité</div></article><article class=\"focus pill\"><img data-p=\"8\" alt=\"\" draggable=\"false\"><div data-id=\"190\" class=\"line \"><b>•  Prompt augmenté</b> : consigne système + passages retenus (fichier, page) + question</div></article><article class=\"focus pill\"><img data-p=\"4\" alt=\"\" draggable=\"false\"><div data-id=\"191\" class=\"line \"><b>•  Answering (LLM)</b> : réponse factuelle avec citation, ex. [Charte_Teletravail, p. 3]</div></article></div>"
  ],
  [
    20,
    "quad",
    "<header><div data-id=\"192\" class=\"line title\">4. <em>Bénéfices</em> pour l’entreprise</div></header><div class=\"grid \"><article class=\"focus \"><img data-p=\"1\" alt=\"\" draggable=\"false\"><div data-id=\"193\" class=\"line \"><b>•  Gain de temps</b> : une question en langage naturel remplace la recherche manuelle.</div></article><article class=\"focus \"><img data-p=\"3\" alt=\"\" draggable=\"false\"><div data-id=\"194\" class=\"line \">•  Réponses vérifiables grâce aux citations [Doc, Page].</div></article><article class=\"focus \"><img data-p=\"2\" alt=\"\" draggable=\"false\"><div data-id=\"195\" class=\"line \"><b>•  Base toujours à jour</b> : on ajoute ou remplace un document, sans ré-entraînement.</div></article><article class=\"focus \"><img data-p=\"6\" alt=\"\" draggable=\"false\"><div data-id=\"196\" class=\"line \">•  Questions hors sujet refusées grâce au seuil de similarité.</div></article></div>"
  ],
  [
    21,
    "last dark",
    "<header><div data-id=\"197\" class=\"line title\">Évaluation du RAG : Framework <em>RAGAS</em></div><div data-id=\"198\" class=\"line sub\">Mesurer séparément la recherche (Retrieval) et la génération (Answering).</div></header><div class=\"grid \"><article class=\"focus \"><div data-id=\"199\" class=\"line lead\">Métriques Retrieval :</div><div data-id=\"200\" class=\"line \">•  Context Precision (absence de bruit)</div><div data-id=\"201\" class=\"line \">•  Context Recall (couverture des infos nécessaires)</div></article><article class=\"focus soft\"><div data-id=\"202\" class=\"line lead\">Métriques Answering :</div><div data-id=\"203\" class=\"line \">•  Faithfulness (fidélité au contexte, zéro hallucination)</div><div data-id=\"204\" class=\"line \">•  Answer Relevance (pertinence par rapport à la question)</div></article></div>"
  ]
];