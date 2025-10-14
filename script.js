// ===============================
// Partie 1 – Syntaxe moderne
// ===============================
function partie1() {
  const out = document.getElementById("out1");
  out.innerHTML = "";

  // Exercice 1 : var, let, const
  var a = "var globale";
  let b = "let globale";
  const c = "const globale";

  let res = `Avant bloc : a=${a}, b=${b}, c=${c}\n`;
  {
    var a = "var redéfinie dans bloc";
    let b = "let dans bloc";
    const c2 = "const dans bloc";
    res += `Dans bloc : a=${a}, b=${b}, c=${c2}\n`;
  }
  res += `Après bloc : a=${a}, b=${b}, c=${c}\n`;
  res += "Réaffecter une const →  Erreur (TypeError).";

  // Exercice 2 : fonction fléchée
  const somme = (x, y) => x + y;

  // Exercice 3 : destructuring
  const user = { name: "Noor", age: 10, city: "Tunis" };
  const { name, age } = user;

  // Exercice 4 : spread operator
  const arr1 = [1, 2, 3];
  const arr2 = [4, 5, 6];
  const fusion = [...arr1, ...arr2];
  const obj = { foo: 1, bar: 2 };
  const copie = { ...obj, bar: 99 };

  out.innerHTML = `<pre>${res}
Somme(2,3) = ${somme(2, 3)}
Destructuring : name=${name}, age=${age}
Fusion tableaux : [${fusion}]
Copie objet : ${JSON.stringify(copie)}</pre>`;
}

// ===============================
// Partie 2 – Objets, Classes, Tableaux
// ===============================
function partie2() {
  const out = document.getElementById("out2");
  out.innerHTML = "";

  // Exercice 5 : objet simple
  const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    annee: 1943,
    getInfo() {
      return `${this.titre} — ${this.auteur} (${this.annee})`;
    },
  };

  // Exercice 6 : classe Etudiant
  class Etudiant {
    constructor(nom, note) {
      this.nom = nom;
      this.note = note;
    }
    getMention() {
      if (this.note >= 16) return "Très bien";
      if (this.note >= 14) return "Bien";
      if (this.note >= 10) return "Passable";
      return "Échec";
    }
  }

  const e1 = new Etudiant("Amina", 17);
  const e2 = new Etudiant("Salah", 13);
  const e3 = new Etudiant("Youssef", 8);

  // Exercice 7 : tableaux
  const notes = [12, 5, 17, 9, 20];
  const moyenne = notes.reduce((s, n) => s + n, 0) / notes.length;
  const tri = [...notes].sort((a, b) => b - a);
  const filtre = notes.filter((n) => n >= 10);

  out.innerHTML = `<pre>${livre.getInfo()}

Etudiants :
- ${e1.nom} (${e1.note}) : ${e1.getMention()}
- ${e2.nom} (${e2.note}) : ${e2.getMention()}
- ${e3.nom} (${e3.note}) : ${e3.getMention()}

Notes : ${notes}
Moyenne : ${moyenne.toFixed(2)}
Tri décroissant : ${tri}
Notes ≥10 : ${filtre}</pre>`;
}

// ===============================
// Partie 3 – Asynchronisme et API
// ===============================
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function partie3() {
  const out = document.getElementById("out3");
  out.innerHTML = "<pre>Début... (attente 2s)</pre>";
  await wait(2000);
  out.innerHTML += "<pre>Fin </pre>";
}

// Fetch API
async function fetchPosts() {
  const out = document.getElementById("miniProject");
  out.innerHTML = "<p>Chargement...</p>";

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    const premiers = data.slice(0, 5);
    out.innerHTML =
      "<h3>5 premiers titres :</h3><ul>" +
      premiers.map((p) => `<li>${p.title}</li>`).join("") +
      "</ul>";
  } catch (err) {
    out.innerHTML = `<p>Erreur : ${err.message}</p>`;
  }
}

// ===============================
// Liens boutons → fonctions
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("runPart1").addEventListener("click", partie1);
  document.getElementById("runPart2").addEventListener("click", partie2);
  document.getElementById("runPart3").addEventListener("click", partie3);
  document.getElementById("runPart3b").addEventListener("click", fetchPosts);
});
