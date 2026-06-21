<!-- TD2 - PHASE 4 : adaptation du catalogue avec Vue.js -->

<template>
    <div class="page">
        <header>
            <nav>
                <a href="#">Accueil</a>
                <a href="#produits">Produits</a>
                <a href="#">Contact</a>
            </nav>

            <h1>Gestionnaire de Stock</h1>

            <input
                v-model="recherche"
                type="search"
                placeholder="Rechercher un produit..."
                @input="rechercherProduits"
            >
        </header>

        <section id="ajout-produit">
            <h2>Ajouter un produit</h2>

            <form @submit.prevent="ajouterProduit">
                <div>
                    <label for="nom">Nom :</label>
                    <input id="nom" v-model="formulaire.nom" type="text" required>
                </div>

                <div>
                    <label for="description">Description :</label>
                    <input id="description" v-model="formulaire.description" type="text" required>
                </div>

                <div>
                    <label for="prix">Prix :</label>
                    <input id="prix" v-model="formulaire.prix" type="number" min="1" required>
                </div>

                <div>
                    <label for="statut">Statut :</label>
                    <select id="statut" v-model="formulaire.statut">
                        <option>En stock</option>
                        <option>Rupture de stock</option>
                        <option>Promotion</option>
                    </select>
                </div>

                <button type="submit">Ajouter</button>
            </form>
        </section>

        <p v-if="aucunProduit" id="message-aucun">
            Aucun produit ne correspond à la recherche.
        </p>

        <section id="produits">
            <article v-for="produit in produits" v-show="produit.visible" :key="produit.id">
                <img :src="produit.image" :alt="produit.nom">
                <h3>{{ produit.nom }}</h3>
                <p>{{ produit.description }}</p>
                <p class="prix">Prix : {{ produit.prix }} €</p>
                <p :class="classeStatut(produit.statut)">Statut : {{ produit.statut }}</p>
            </article>
        </section>
    </div>
</template>

<script>
import imageClavier from "./images/clavier.jpg";
import imageSouris from "./images/souris.jpg";
import imageEcran from "./images/ecran.jpg";
import imageProduit from "./images/produit.jpg";

// TD2 - PHASE 4 : données et fonctions gérées avec Vue.js
export default {
    data() {
        return {
            recherche: "",
            aucunProduit: false,
            prochainId: 4,
            imagesProduits: [imageClavier, imageSouris, imageEcran, imageProduit],
            produits: [
                {
                    id: 1,
                    nom: "Clavier mécanique",
                    description: "Clavier RGB avec switches rapides pour gaming et bureautique.",
                    prix: 79,
                    statut: "En stock",
                    image: imageClavier,
                    visible: true
                },
                {
                    id: 2,
                    nom: "Souris ergonomique",
                    description: "Souris sans fil avec précision haute performance.",
                    prix: 39,
                    statut: "Rupture de stock",
                    image: imageSouris,
                    visible: true
                },
                {
                    id: 3,
                    nom: "Écran 24 pouces",
                    description: "Écran Full HD idéal pour le travail et le multimédia.",
                    prix: 149,
                    statut: "En stock",
                    image: imageEcran,
                    visible: true
                }
            ],
            formulaire: {
                nom: "",
                description: "",
                prix: "",
                statut: "En stock"
            }
        };
    },

    methods: {
        rechercherProduits() {
            let nombreProduitsVisibles = 0;
            const texteRecherche = this.recherche.toLowerCase();

            for (let i = 0; i < this.produits.length; i++) {
                const nom = this.produits[i].nom.toLowerCase();

                if (nom.indexOf(texteRecherche) !== -1) {
                    this.produits[i].visible = true;
                    nombreProduitsVisibles++;
                } else {
                    this.produits[i].visible = false;
                }
            }

            this.aucunProduit = nombreProduitsVisibles === 0;
        },

        ajouterProduit() {
            if (
                this.formulaire.nom === "" ||
                this.formulaire.description === "" ||
                this.formulaire.prix === ""
            ) {
                alert("Veuillez remplir tous les champs.");
                return;
            }

            this.produits.push({
                id: this.prochainId,
                nom: this.formulaire.nom,
                description: this.formulaire.description,
                prix: this.formulaire.prix,
                statut: this.formulaire.statut,
                image: this.imageAuHasard(),
                visible: true
            });

            this.prochainId++;
            this.formulaire.nom = "";
            this.formulaire.description = "";
            this.formulaire.prix = "";
            this.formulaire.statut = "En stock";
            this.rechercherProduits();
            alert("Le produit a bien été ajouté.");
        },

        classeStatut(statut) {
            if (statut === "En stock") {
                return "statut en-stock";
            }

            if (statut === "Rupture de stock") {
                return "statut rupture";
            }

            return "statut promotion";
        },

        imageAuHasard() {
            const numeroImage = Math.floor(Math.random() * this.imagesProduits.length);
            return this.imagesProduits[numeroImage];
        }
    }
};
</script>

<style>
/* TD2 - PHASE 4 : styles placés dans le composant Vue */
body {
    margin: 0;
}

.page {
    min-height: 100vh;
    background-color: #f1f3f6;
    color: #222222;
    font-family: Arial, sans-serif;
}

header {
    padding: 15px 5%;
    background-color: #24478f;
    color: white;
}

nav {
    margin-bottom: 15px;
}

nav a {
    margin-right: 20px;
    color: white;
    text-decoration: none;
}

h1 {
    margin: 0 0 15px 0;
}

input[type="search"] {
    width: 250px;
    padding: 8px;
    border: none;
}

#ajout-produit {
    width: 85%;
    margin: 25px auto;
    padding: 20px;
    background-color: white;
}

form div {
    margin-bottom: 12px;
}

form label {
    display: inline-block;
    width: 110px;
}

form input,
form select {
    width: 220px;
    padding: 7px;
}

button {
    padding: 8px 15px;
    border: none;
    background-color: #24478f;
    color: white;
}

#message-aucun {
    width: 85%;
    margin: 25px auto;
    padding: 15px;
    background-color: #ffd2d2;
    color: #9b1c1c;
    text-align: center;
}

#produits {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
    width: 90%;
    margin: 30px auto;
}

article {
    padding: 15px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 6px #bbbbbb;
    text-align: center;
}

article img {
    width: 100%;
    height: 150px;
    object-fit: cover;
}

article h3,
.prix {
    color: #24478f;
}

.prix,
.statut {
    font-weight: bold;
}

.statut {
    padding: 7px;
    border-radius: 4px;
}

.en-stock {
    background-color: #c9f3da;
    color: #12632f;
}

.rupture {
    background-color: #ffd2d2;
    color: #9b1c1c;
}

.promotion {
    background-color: #fff0b8;
    color: #7a5700;
}
</style>
