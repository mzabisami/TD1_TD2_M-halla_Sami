<!-- TD1 - PHASE 4 : adaptation des trois premières phases avec Vue.js -->

<template>
  <div class="page">
    <header>
      <div class="logo">SS</div>
      <h1>Serveur Sécurité - Monitoring</h1>
      <span class="phase-badge">Phase 4 - Vue.js</span>
    </header>

    <main>
      <section>
        <h2>Alertes de sécurité</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Port</th>
              <th>Adresse IP source</th>
              <th>Type d'alerte</th>
              <th>Niveau de sévérité</th>
              <th>Action</th>
              <th>Suppression</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(alerte, index) in alertes" :key="alerte.id">
              <td>{{ alerte.id }}</td>
              <td>{{ alerte.date }}</td>
              <td>{{ alerte.port }}</td>
              <td>{{ alerte.ip }}</td>
              <td>{{ alerte.type }}</td>
              <td>{{ alerte.severite }}</td>
              <td>{{ alerte.action }}</td>
              <td>
                <button type="button" class="supprimer" @click="supprimerAlerte(index)">
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Ajouter une alerte</h2>

        <form @submit.prevent="ajouterAlerte">
          <div>
            <label for="port">Port :</label>
            <input id="port" v-model="formulaire.port" type="number" min="1" max="65535" required>
          </div>

          <div>
            <label for="ip-source">Adresse IP source :</label>
            <input id="ip-source" v-model="formulaire.ip" type="text" placeholder="192.168.1.10" required>
          </div>

          <div>
            <label for="type-alerte">Type d'alerte :</label>
            <select id="type-alerte" v-model="formulaire.type">
              <option>Intrusion</option>
              <option>Scan de port</option>
              <option>Malware</option>
            </select>
          </div>

          <div>
            <label for="severite">Sévérité :</label>
            <select id="severite" v-model="formulaire.severite">
              <option>Faible</option>
              <option>Moyenne</option>
              <option>Élevée</option>
            </select>
          </div>

          <fieldset>
            <legend>Action à effectuer</legend>
            <input id="autoriser" v-model="formulaire.action" type="radio" value="Autoriser" required>
            <label for="autoriser">Autoriser</label>

            <input id="bloquer" v-model="formulaire.action" type="radio" value="Bloquer">
            <label for="bloquer">Bloquer</label>
          </fieldset>

          <button type="submit">Ajouter</button>
        </form>
      </section>

      <section>
        <h2>Veille sécurité</h2>

        <article>
          <h3>Nouvelle faille détectée</h3>
          <p>Une vulnérabilité critique a été identifiée sur certains serveurs web.</p>
          <a href="https://www.cert.ssi.gouv.fr/">
            Consulter les alertes du CERT-FR
          </a>
        </article>

        <article>
          <h3>Mise à jour de sécurité</h3>
          <p>Un correctif important est disponible pour les systèmes Linux.</p>
          <a href="https://cyber.gouv.fr/">
            Consulter les recommandations de sécurité
          </a>
        </article>
      </section>
    </main>
  </div>
</template>

<script>
// PHASE 4 : les données et les fonctions sont maintenant gérées par Vue.js
export default {
  data() {
    return {
      prochainId: 3,
      alertes: [
        {
          id: 1,
          date: "03/05/2026",
          port: 443,
          ip: "192.168.1.10",
          type: "Intrusion",
          severite: "Élevée",
          action: "Bloquer"
        },
        {
          id: 2,
          date: "03/05/2026",
          port: 22,
          ip: "10.0.0.5",
          type: "Scan de port",
          severite: "Moyenne",
          action: "Autoriser"
        }
      ],
      formulaire: {
        port: "",
        ip: "",
        type: "Intrusion",
        severite: "Faible",
        action: ""
      }
    };
  },

  methods: {
    ajouterAlerte() {
      if (
        this.formulaire.port === "" ||
        this.formulaire.ip === "" ||
        this.formulaire.action === ""
      ) {
        alert("Veuillez remplir tous les champs obligatoires.");
        return;
      }

      this.alertes.push({
        id: this.prochainId,
        date: new Date().toLocaleDateString("fr-FR"),
        port: this.formulaire.port,
        ip: this.formulaire.ip,
        type: this.formulaire.type,
        severite: this.formulaire.severite,
        action: this.formulaire.action
      });

      this.prochainId++;
      this.reinitialiserFormulaire();
      alert("L'alerte a bien été ajoutée.");
    },

    supprimerAlerte(index) {
      this.alertes.splice(index, 1);
    },

    reinitialiserFormulaire() {
      this.formulaire.port = "";
      this.formulaire.ip = "";
      this.formulaire.type = "Intrusion";
      this.formulaire.severite = "Faible";
      this.formulaire.action = "";
    }
  }
};
</script>

<style>
/* PHASE 4 : styles intégrés dans le composant Vue */
body {
  margin: 0;
}

.page {
  min-height: 100vh;
  background-color: #eef2f5;
  color: #222222;
  font-family: Arial, sans-serif;
}

header {
  display: flex;
  align-items: center;
  padding: 20px 5%;
  background-color: #123b5d;
  color: white;
}

header h1 {
  margin: 0;
}

.logo {
  margin-right: 15px;
  padding: 10px;
  border: 2px solid white;
  font-size: 20px;
  font-weight: bold;
}

.phase-badge {
  margin-left: auto;
  padding: 7px 12px;
  border: 1px solid white;
  border-radius: 4px;
  font-weight: bold;
}

main {
  width: 90%;
  margin: 0 auto;
  padding: 30px 0;
}

section {
  margin-bottom: 25px;
  padding: 20px;
  background-color: white;
}

h2 {
  margin-top: 0;
  color: #123b5d;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 10px;
  border: 1px solid #aab4bd;
  text-align: left;
}

th {
  background-color: #27658f;
  color: white;
}

tbody tr:nth-child(even) {
  background-color: #edf5fa;
}

form div {
  margin-bottom: 15px;
}

form div label {
  display: inline-block;
  width: 160px;
  font-weight: bold;
}

input[type="number"],
input[type="text"],
select {
  width: 220px;
  padding: 8px;
  border: 1px solid #9aa6af;
}

fieldset {
  margin-bottom: 15px;
  padding: 12px;
  border: 1px solid #9aa6af;
}

legend {
  font-weight: bold;
}

button {
  padding: 9px 18px;
  border: none;
  background-color: #27658f;
  color: white;
}

.supprimer {
  padding: 6px 10px;
  background-color: #b12b2b;
}

article {
  margin-top: 15px;
  padding: 15px;
  border: 1px solid #9aa6af;
  background-color: #f5f8fa;
}

article h3 {
  margin-top: 0;
  color: #174867;
}

article a {
  color: #27658f;
}
</style>
