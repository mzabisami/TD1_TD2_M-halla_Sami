/* TD1 - PHASE 3 : rendre la page dynamique avec JavaScript */

const formulaire = document.getElementById("form-alerte");
const tableauAlertes = document.getElementById("table-alertes");
let prochainId = tableauAlertes.rows.length + 1;

// PHASE 3 : récupération et vérification des données du formulaire
formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const port = document.getElementById("port").value;
    const adresseIp = document.getElementById("ip-source").value.trim();
    const selectType = document.getElementById("type-alerte");
    const selectSeverite = document.getElementById("severite");
    const actionChoisie = document.querySelector('input[name="action"]:checked');

    if (port === "" || adresseIp === "" || actionChoisie === null) {
        alert("Veuillez remplir tous les champs obligatoires.");
        return;
    }

    // PHASE 3 : création d'une nouvelle ligne dans le tableau
    const nouvelleLigne = document.createElement("tr");
    const nouvelId = prochainId;
    const date = new Date().toLocaleDateString("fr-FR");
    prochainId++;

    const donneesAlerte = [
        nouvelId,
        date,
        port,
        adresseIp,
        selectType.options[selectType.selectedIndex].text,
        selectSeverite.options[selectSeverite.selectedIndex].text,
        actionChoisie.value === "autoriser" ? "Autoriser" : "Bloquer"
    ];

    donneesAlerte.forEach(function (donnee) {
        const cellule = document.createElement("td");
        cellule.textContent = donnee;
        nouvelleLigne.appendChild(cellule);
    });

    const celluleSuppression = document.createElement("td");
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.className = "supprimer";
    boutonSupprimer.textContent = "Supprimer";
    celluleSuppression.appendChild(boutonSupprimer);
    nouvelleLigne.appendChild(celluleSuppression);

    tableauAlertes.appendChild(nouvelleLigne);
    formulaire.reset();
    alert("L'alerte a bien été ajoutée.");
});

// PHASE 3 (optionnel) : suppression d'une alerte
tableauAlertes.addEventListener("click", function (evenement) {
    if (evenement.target.className === "supprimer") {
        evenement.target.parentElement.parentElement.remove();
    }
});
