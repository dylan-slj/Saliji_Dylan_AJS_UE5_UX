'use strict'

const graphMois = document.getElementById("graphique-mois");
const graphCate = document.getElementById("graphique-categorie");


fetch("./json/librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {

        const parCate = ventes.reduce(function (acc, livre) {
            if (acc[livre.mois] === undefined) {
                acc[livre.mois] = 0;
            }

            acc[livre.mois] = acc[livre.mois] + livre.montant;
            return acc;
        }, {});

        const labelsGraphCate = Object.keys(parCate);
        const datasGraphCate = Object.values(parCate);

        new Chart(graphMois, {
            type: "bar",
            data: {
                labels: labelsGraphCate,
                datasets: [{
                    label: "Ventes par mois",
                    data: datasGraphCate,
                }],
            },
        });


        const parMois = ventes.reduce(function (acc, livre) {
            if (acc[livre.categorie] === undefined) {
                acc[livre.categorie] = 0;
            }

            acc[livre.categorie] = acc[livre.categorie] + livre.montant;
            return acc;
        }, {});

        const labelsGraphMois = Object.keys(parMois);
        const datasGraphMois = Object.values(parMois);


        new Chart(graphCate, {
            type: "pie",
            data: {
                labels: labelsGraphMois,
                datasets: [{
                    label: "Ventes par catégories",
                    data: datasGraphMois,
                }],
            },
        });
    })