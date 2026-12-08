
// Aker Emlak - Ilan listeleme ve filtreleme

document.addEventListener("DOMContentLoaded", function() {

    const arama = document.getElementById("search-input");
    const tur = document.getElementById("type-filter");
    const siralama = document.getElementById("sort-filter");
    const temizle = document.getElementById("reset-filter");
    const liste = document.getElementById("ilan-listesi");
    const sonucSayisi = document.getElementById("result-count");

    // Ilanlari ekranda gosteren fonksiyon

    function ilanlariGoster(veriler) {

        let html = "";

        if (veriler.length === 0) {

            liste.innerHTML = `
                <p class="empty-message">
                    Aramanıza uygun ilan bulunamadı.
                </p>
            `;

        } else {

            veriler.forEach(function(ilan) {

                html += ilanKartiOlustur(ilan);

            });

            liste.innerHTML = html;
        }

        sonucSayisi.textContent =
            veriler.length + " ilan bulundu.";
    }

    // Arama, filtreleme ve siralama

    function ilanlariFiltrele() {

        const arananKelime = arama.value
            .toLocaleLowerCase("tr-TR")
            .trim();

        const secilenTur = tur.value;

        const secilenSiralama = siralama.value;

        let filtrelenenIlanlar = ilanlar.filter(function(ilan) {

            const baslik = ilan.baslik.toLocaleLowerCase("tr-TR");

            const konum = ilan.konum.toLocaleLowerCase("tr-TR");

            const aramaUyuyor =
                baslik.includes(arananKelime) ||
                konum.includes(arananKelime);

            const turUyuyor =
                secilenTur === "all" ||
                ilan.tur === secilenTur;

            return aramaUyuyor && turUyuyor;

        });

        // Fiyata gore siralama

        if (secilenSiralama === "asc") {

            filtrelenenIlanlar.sort(function(a, b) {
                return a.fiyat - b.fiyat;
            });

        } else if (secilenSiralama === "desc") {

            filtrelenenIlanlar.sort(function(a, b) {
                return b.fiyat - a.fiyat;
            });

        }

        ilanlariGoster(filtrelenenIlanlar);
    }

    // Kullanici etkilesimleri

    arama.addEventListener("input", ilanlariFiltrele);

    tur.addEventListener("change", ilanlariFiltrele);

    siralama.addEventListener("change", ilanlariFiltrele);

    // Filtreleri temizleme

    temizle.addEventListener("click", function() {

        arama.value = "";

        tur.value = "all";

        siralama.value = "default";

        ilanlariFiltrele();

    });

    // Sayfa ilk acildiginda tum ilanlari goster

    ilanlariFiltrele();

});
