
// Aker Emlak - Favoriler sayfasi

function favorileriGoster() {

    const liste = document.getElementById("favorite-list");

    const sayac = document.getElementById("favorite-count");

    const temizleButonu = document.getElementById("clear-favorites");

    const favoriler = favorileriGetir();

    // Favorilere eklenen ilanlari sec

    const favoriIlanlar = ilanlar.filter(function(ilan) {

        return favoriler.includes(ilan.id);

    });

    // Favori ilan sayisini goster

    sayac.textContent =
        favoriIlanlar.length + " favori ilan";

    temizleButonu.disabled = favoriIlanlar.length === 0;

    // Favori yoksa mesaj goster

    if (favoriIlanlar.length === 0) {

        liste.innerHTML = `

            <div class="empty-favorites">

                <div class="empty-heart">♡</div>

                <h2>Henüz favori ilanınız yok.</h2>

                <p>
                    Beğendiğiniz ilanları favorilerinize
                    ekleyerek daha sonra inceleyebilirsiniz.
                </p>

                <a href="ilanlar.html" class="btn">

                    İlanları Keşfet

                </a>

            </div>

        `;

        return;
    }

    // Favori ilanlari listele

    let html = "";

    favoriIlanlar.forEach(function(ilan) {

        html += ilanKartiOlustur(ilan);

    });

    liste.innerHTML = html;
}

// Sayfa yuklendiginde

document.addEventListener("DOMContentLoaded", function() {

    favorileriGoster();

    const temizleButonu = document.getElementById("clear-favorites");

    temizleButonu.addEventListener("click", function() {

        const onay = confirm(
            "Tüm favori ilanlarınızı kaldırmak istediğinize emin misiniz?"
        );

        if (onay) {

            favorileriKaydet([]);

            favorileriGoster();

        }
    });
});
                                                                    