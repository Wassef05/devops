
const nom = "Ahmed"; // const déclare une variable dont la valeur ne sera pas réaffectée.
// Les textes sont écrits entre guillemets.
const age = 20;
let note = 15;// let déclare une variable dont la valeur peut changer.
// Les nombres s'écrivent sans guillemets.
console.log("Nom :", nom);
console.log("Âge :", age);
console.log("Note :", note);



//vérifier si un étudiant a réussi.
const note1 = 14;

if (note1 >= 10) {
  console.log("Étudiant admis");
} else {
  console.log("Étudiant non admis");
}
// exercice:Change la note à 8 et prévoir le résultat avant d'exécuter le programme.


//3. Les fonctions


function saluer(nom /**nom est un paramètre qui reçoit une valeur. */) { //function permet de déclarer une fonction.
  console.log("Bonjour " + nom);
}

saluer("Ahmed");//appelle la fonction en transmettant "Ahmed".
saluer("Mariem");
saluer("Youssef");



//4. Les tableaux
//Un tableau permet de stocker plusieurs valeurs dans une seule variable.

const etudiants = ["Ahmed", "Mariem", "Youssef"];

console.log(etudiants[0]);
console.log(etudiants[1]);
console.log(etudiants[2]);
//Attention : les indices d'un tableau commencent à 0. Ainsi, etudiants[0] désigne le premier élément.

//Pour afficher tous les étudiants :
const etudiantss = ["Ahmed", "Mariem", "Youssef"];

for (const etudiant of etudiantss) {//La boucle for...of parcourt les éléments du tableau un par un.
  console.log(etudiant);
}




//5. Les objets
//Un objet permet de regrouper plusieurs informations concernant une même personne ou un même élément.

const etudiant = {
  nom: "Ahmed",
  age: 20,
  ville: "Sousse"
};

console.log(etudiant.nom);
console.log(etudiant.age);
console.log(etudiant.ville);
888888888888888888888888888888888888888888888888


//Créer le premier serveur web avec Node.js
//C'est la partie la plus importante pour introduire le backend. Jusqu'ici, les programmes affichaient des résultats dans le terminal. Maintenant, nous allons créer un programme qui répond aux demandes d'un navigateur.

const http = require("http"); //require("http")	Importe le module HTTP fourni par Node.js.

const serveur = http.createServer((req, res) => { //http.createServer(...):	Crée un serveur qui peut recevoir des requêtes.
  res.writeHead(200, {//req:	Représente la requête reçue du client. / res:	Permet de préparer et d'envoyer la réponse.
   //res.writeHead(200, ...):	Définit le statut HTTP et le type de contenu de la réponse.
    "Content-Type": "text/plain; charset=utf-8"
  });

  res.end("Bonjour ! Mon premier serveur Node.js"); //res.end(...)	Envoie la réponse et termine son traitement.
});

serveur.listen(3000, () => {//serveur.listen(3000, ...)	Démarre le serveur sur le port 3000.
  console.log("Serveur lancé sur http://localhost:3000");
});


//Maintenant, nous allons faire en sorte que le serveur affiche un contenu différent selon l'adresse demandée.
//Remplace le code de index.js par :

// const http = require("http");

// const serveur = http.createServer((req, res) => {
//   res.writeHead(200, {
//     "Content-Type": "text/plain; charset=utf-8"
//   });

//   if (req.url === "/") {
//     res.end("Page d'accueil");
//   } else if (req.url === "/about") {
//     res.end("Page à propos");
//   } else if (req.url === "/contact") {
//     res.end("Page contact");
//   } else {
//     res.writeHead(404, {
//       "Content-Type": "text/plain; charset=utf-8"
//     });
//     res.end("Page introuvable");
//   }
// });

// serveur.listen(3000, () => {
//   console.log("Serveur lancé sur le port 3000");
// });

//Ici, req.url: permet de connaître le chemin demandé par le navigateur. Pour cet exemple, nous n'avons pas besoin d'Express : le module natif http suffit.





//Exercice 1 — Afficher les informations d'un étudiant
//Énoncé : créez un fichier exercice1.js. Déclarez le nom, l'âge et la ville d'un étudiant, puis affichez les informations dans le terminal.
//correction

// const nom = "Ahmed";
// const age = 20;
// const ville = "Sousse";

// console.log("Nom :", nom);
// console.log("Âge :", age);
// console.log("Ville :", ville);





// Exercice 2 — Vérifier une note
// Énoncé : déclarez une variable note. Si la note est supérieure ou égale à 10, affichez « Admis », sinon affichez « Refusé ».
// Correction

// const note = 14;

// if (note >= 10) {
//   console.log("Admis");
// } else {
//   console.log("Refusé");
// }



// Exercice 3 — Créer une fonction de calcul
// Énoncé : créez une fonction addition qui reçoit deux nombres et affiche leur somme.
// Correction

// function addition(a, b) {
//   return a + b;
// }

// const resultat = addition(5, 3);

// console.log("Résultat :", resultat);