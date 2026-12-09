const filtre = document.querySelector("#genre");
const plus300 = document.querySelector("#plus300");


fetch("./json/livres.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (livres) {
        for (const livre of livres) {
            afficherLivre(livre);
        }

        plus300.addEventListener("click", function () {

            const plusDe300 = livres.filter(function (e) {
                return e.pages >= 300;
            })

            liste.innerHTML = "";

            for (const livre of plusDe300) {
                afficherLivre(livre);
            }
        })

        filtre.addEventListener("change", function () {
            genreChoisi = filtre.value
            choixGenre(genreChoisi, livres)
        })

    })






























function afficherLivre(livre) {
    const carte = document.createElement("div");

    carte.innerHTML = `<div class="card"><div class="card-body">
                 <h5 class="card-title">${livre.titre}</h5>
                 <p class="card-text">${livre.annee} · ${livre.auteur} · Nombre de pages : ${livre.pages} · ${livre.genre}</p>
                 </div></div>`

    liste.appendChild(carte);
}

function choixGenre(genreSelectionnee, livres) {

    if (genreSelectionnee !== "all") {
        const genre = livres.filter(function (e) {
            return e.genre == genreSelectionnee;
        })

        liste.innerHTML = "";

        for (const livre of genre) {
            afficherLivre(livre);
        }
    }
    else {

        liste.innerHTML = "";

        for (const livre of livres) {
            afficherLivre(livre);
        }
    }
}