
// Aker Emlak - Ortak JavaScript islemleri

// Fiyat bicimlendirme

function fiyatFormatla(fiyat) {
    return fiyat.toLocaleString("tr-TR") + " TL";
}

// Kaydedilen favorileri getir

function favorileriGetir() {
    return JSON.parse(
        localStorage.getItem("akerFavoriler") || "[]"
    );
}

// Favorileri tarayiciya kaydet

function favorileriKaydet(favoriler) {
    localStorage.setItem(
        "akerFavoriler",
        JSON.stringify(favoriler)
    );
}

// Favori ekleme ve kaldirma

function favoriDegistir(id) {

    let favoriler = favorileriGetir();

    if (favoriler.includes(id)) {

        favoriler = favoriler.filter(function(favoriId) {
            return favoriId !== id;
        });

    } else {

        favoriler.push(id);

    }

    favorileriKaydet(favoriler);

    favoriButonlariniGuncelle();

    // Favoriler sayfasindaysak listeyi yenile

    if (typeof favorileriGoster === "function") {
        favorileriGoster();
    }
}

// Kalp butonlarini guncelle

function favoriButonlariniGuncelle() {

    const favoriler = favorileriGetir();

    const butonlar = document.querySelectorAll(".favorite-btn");

    butonlar.forEach(function(buton) {

        const id = Number(buton.dataset.id);

        const favoride = favoriler.includes(id);

        buton.classList.toggle("favorited", favoride);

        buton.textContent = favoride ? "♥" : "♡";

        buton.setAttribute(
            "aria-pressed",
            String(favoride)
        );

        buton.setAttribute(
            "aria-label",
            favoride ? "Favorilerden kaldır" : "Favorilere ekle"
        );

        buton.title = favoride
            ? "Favorilerden kaldır"
            : "Favorilere ekle";
    });
}

// Ilan karti olusturma

function ilanKartiOlustur(ilan) {

    const favoride = favorileriGetir().includes(ilan.id);

    return `
        <article class="property-card">

            <div class="property-image">

                <img src="${ilan.gorsel}" alt="${ilan.baslik}">

                <span class="property-type">
                    ${ilan.tur}
                </span>

                <button
                    type="button"
                    class="favorite-btn ${favoride ? "favorited" : ""}"
                    data-id="${ilan.id}"
                    aria-pressed="${favoride}"
                    aria-label="${favoride ? "Favorilerden kaldır" : "Favorilere ekle"}"
                    title="${favoride ? "Favorilerden kaldır" : "Favorilere ekle"}"
                >
                    ${favoride ? "♥" : "♡"}
                </button>

            </div>

            <div class="property-content">

                <h3>${ilan.baslik}</h3>

                <p class="property-location">
                    ${ilan.konum}, İstanbul
                </p>

                <div class="property-details">

                    <span>${ilan.oda} Oda</span>

                    <span>${ilan.metrekare} m²</span>

                </div>

                <p class="property-price">

                    ${fiyatFormatla(ilan.fiyat)}

                    ${ilan.tur === "Kiralık" ? "/ay" : ""}

                </p>

                <a href="iletisim.html" class="btn property-btn">
                    Bilgi Al
                </a>

            </div>

        </article>
    `;
}

// Ana sayfada one cikan ilanlari goster

function oneCikanIlanlariGoster() {

    const liste = document.getElementById("featured-list");

    if (!liste) {
        return;
    }

    const oneCikanlar = ilanlar.filter(function(ilan) {
        return ilan.oneCikan === true;
    });

    let html = "";

    oneCikanlar.forEach(function(ilan) {
        html += ilanKartiOlustur(ilan);
    });

    liste.innerHTML = html;
}

// Favori butonuna tiklanmasini dinle

document.addEventListener("click", function(event) {

    const buton = event.target.closest(".favorite-btn");

    if (buton) {

        const id = Number(buton.dataset.id);

        favoriDegistir(id);

    }
});

// Sayfa yuklendiginde

document.addEventListener("DOMContentLoaded", function() {

    oneCikanIlanlariGoster();

    favoriButonlariniGuncelle();

});
