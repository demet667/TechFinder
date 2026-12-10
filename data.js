// ===== 1) COLLE ICI TA CONFIG FIREBASE (voir instructions) =====
const CFG = {
  apiKey: "TA_VRAIE_API_KEY",
  authDomain: "TON_VRAI_PROJET.firebaseapp.com",
  databaseURL: "TA_VRAIE_URL_REALTIME_DATABASE",
  projectId: "TON_VRAI_PROJECT_ID",
  appId: "TON_VRAI_APP_ID"
};// ================================================================

// ===== 30 MINI-JEUX : 15 réflexion (jours pairs) + 15 pour rire (jours impairs) =====
const g=(n,d,e,c)=>({n,d,e,c:c||{}});
const THINK=[
g("Calcul éclair","Additions en 30 s. Bonne réponse +10, erreur −5.","math",{o:"+"}),
g("Soustractions","Soustractions en 30 s. +10 / −5.","math",{o:"-"}),
g("Tables de multiplication","Multiplications en 30 s. +10 / −5.","math",{o:"×"}),
g("Mix d'opérations","+ − × mélangés, 30 s.","math",{o:"m"}),
g("Gros nombres","Additions de gros nombres, 30 s.","math",{o:"+",b:1}),
g("Grandes multiplications","Tables jusqu'à 12 et plus, 30 s.","math",{o:"×",b:1}),
g("Le plus grand","Quel calcul donne le plus gros résultat ? 30 s.","cmp"),
g("Suite logique","Trouve le nombre suivant. 40 s.","seq",{m:0}),
g("Suites tordues","Suites doublées et carrées. 40 s.","seq",{m:1}),
g("Simon","Répète la séquence. Va le plus loin possible.","simon",{n:4}),
g("Simon XXL","Simon sur 9 cases. Le plus loin possible.","simon",{n:9}),
g("Schulte 4×4","Touche 1, 2, 3… le plus vite possible.","sch",{n:4,m:300,k:5}),
g("Schulte 5×5","Touche 1 à 25 dans l'ordre, vite !","sch",{n:5,m:500,k:5}),
g("Intrus emoji","Trouve l'emoji différent. 30 s.","odd"),
g("Œil de lynx","Trouve la case à la couleur légèrement différente. 30 s.","odd",{k:1})];
const FUN=[
g("Mitraillette","Tape le plus de fois possible en 10 s !","tap",{s:10}),
g("Gauche-Droite","Alterne les deux boutons, 10 s. Taper deux fois du même côté ne compte pas.","tap",{s:10,alt:1}),
g("Réflexes","Tape dès que l'écran devient vert. 5 manches.","react",{n:5}),
g("Réflexes marathon","8 manches de réflexes. Tape vert, jamais rouge !","react",{n:8}),
g("Tape-taupe","Tape les 🐹 pendant 20 s.","whack",{t:20,f:800}),
g("Tape-taupe & bombes","Tape les 🐹, évite les 💣 (−3) !","whack",{t:20,f:700,b:1}),
g("Taupes turbo","15 s, ça va très vite !","whack",{t:15,f:450}),
g("Chrono 5 secondes","Arrête le chrono pile sur 5,00 s. 3 essais.","stop",{t:5}),
g("Chrono aveugle","Le chrono disparaît après 2 s. Arrête-le à 10 s. 3 essais.","stop",{t:10,h:1}),
g("Chrono fantôme","Chiffres cachés après 2 s. Vise 7 s. 3 essais.","stop",{t:7,h:1}),
g("Pile au centre","Arrête la barre pile au milieu. 5 coups.","bar",{s:1.2}),
g("Centre express","Pareil, mais beaucoup plus vite !","bar",{s:2.4}),
g("Pluie de ronds","Tape les 🟢, évite les 🔴 (−2). 25 s.","fall",{e:["🟢","🔴"]}),
g("Étoiles filantes","Attrape les ⭐, évite les 💣. 25 s.","fall",{e:["⭐","💣"]}),
g("Devine la couleur","Pur hasard : rouge ou bleu ? 10 manches.","guess")];
