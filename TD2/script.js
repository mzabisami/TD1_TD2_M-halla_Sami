/* TD2 - PHASE 3 : rendre le catalogue dynamique avec JavaScript */

const recherche = document.getElementById("recherche");
const formulaire = document.getElementById("form-produit");
const catalogue = document.getElementById("produits");
const messageAucun = document.getElementById("message-aucun");
const imagesProduits = [
    "images/clavier.jpg",
    "images/souris.jpg",
    "images/ecran.jpg",
    "images/produit.jpg"
];

// Recherche des produits en temps réel
recherche.addEventListener("input", function () {
    filtrerProduits();
});

function filtrerProduits() {
    const texteRecherche = recherche.value.toLowerCase();
    const produits = catalogue.querySelectorAll("article");
    let nombreProduitsVisibles = 0;

    for (let i = 0; i < produits.length; i++) {
        const nomProduit = produits[i].querySelector("h3").textContent.toLowerCase();

        if (nomProduit.indexOf(texteRecherche) !== -1) {
            produits[i].style.display = "block";
            nombreProduitsVisibles++;
        } else {
            produits[i].style.display = "none";
        }
    }

    if (nombreProduitsVisibles === 0) {
        messageAucun.style.display = "block";
    } else {
        messageAucun.style.display = "none";
    }
}

// Ajout d'un produit dans le catalogue
formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = document.getElementById("nom").value;
    const description = document.getElementById("description").value;
    const prix = document.getElementById("prix").value;
    const statut = document.getElementById("statut").value;

    if (nom === "" || description === "" || prix === "") {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const article = document.createElement("article");
    const image = document.createElement("img");
    const titre = document.createElement("h3");
    const texteDescription = document.createElement("p");
    const textePrix = document.createElement("p");
    const texteStatut = document.createElement("p");

    const numeroImage = Math.floor(Math.random() * imagesProduits.length);
    image.src = imagesProduits[numeroImage];
    image.alt = nom;
    titre.textContent = nom;
    texteDescription.textContent = description;
    textePrix.textContent = "Prix : " + prix + " €";
    textePrix.className = "prix";
    texteStatut.textContent = "Statut : " + statut;

    if (statut === "En stock") {
        texteStatut.className = "statut en-stock";
    } else if (statut === "Rupture de stock") {
        texteStatut.className = "statut rupture";
    } else {
        texteStatut.className = "statut promotion";
    }

    article.appendChild(image);
    article.appendChild(titre);
    article.appendChild(texteDescription);
    article.appendChild(textePrix);
    article.appendChild(texteStatut);
    catalogue.appendChild(article);

    formulaire.reset();
    filtrerProduits();
    alert("Le produit a bien été ajouté.");
});
