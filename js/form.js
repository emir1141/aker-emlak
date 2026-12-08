
// Aker Emlak - Iletisim formu dogrulama

document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("contact-form");

    const adSoyad = document.getElementById("fullname");

    const email = document.getElementById("email");

    const telefon = document.getElementById("phone");

    const konu = document.getElementById("subject");

    const mesaj = document.getElementById("message");

    const basariMesaji = document.getElementById("form-success");


    // Hata mesaji gosteren fonksiyon

    function hataGoster(input, hataId, mesaj) {

        document.getElementById(hataId).textContent = mesaj;

        input.classList.add("input-error");

        input.setAttribute("aria-invalid", "true");

    }


    // Hata mesajini temizleyen fonksiyon

    function hataTemizle(input, hataId) {

        document.getElementById(hataId).textContent = "";

        input.classList.remove("input-error");

        input.removeAttribute("aria-invalid");

    }


    // E-posta kontrol fonksiyonu

    function emailKontrol(email) {

        const desen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return desen.test(email);

    }


    // Telefon kontrol fonksiyonu

    function telefonKontrol(telefon) {

        const temizTelefon = telefon.replace(/[\s()-]/g, "");

        const desen = /^0?5\d{9}$/;

        return desen.test(temizTelefon);

    }


    // Form gonderme olayi

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let formGecerli = true;

        basariMesaji.hidden = true;


        // Onceki hatalari temizle

        hataTemizle(adSoyad, "name-error");

        hataTemizle(email, "email-error");

        hataTemizle(telefon, "phone-error");

        hataTemizle(konu, "subject-error");

        hataTemizle(mesaj, "message-error");


        // Ad soyad kontrolu

        if (adSoyad.value.trim().length < 3) {

            hataGoster(
                adSoyad,
                "name-error",
                "Lütfen geçerli bir ad soyad giriniz."
            );

            formGecerli = false;

        }


        // E-posta kontrolu

        if (!emailKontrol(email.value.trim())) {

            hataGoster(
                email,
                "email-error",
                "Lütfen geçerli bir e-posta adresi giriniz."
            );

            formGecerli = false;

        }


        // Telefon kontrolu

        if (!telefonKontrol(telefon.value.trim())) {

            hataGoster(
                telefon,
                "phone-error",
                "Lütfen geçerli bir cep telefonu numarası giriniz."
            );

            formGecerli = false;

        }


        // Konu kontrolu

        if (konu.value === "") {

            hataGoster(
                konu,
                "subject-error",
                "Lütfen bir konu seçiniz."
            );

            formGecerli = false;

        }


        // Mesaj kontrolu

        if (mesaj.value.trim().length < 10) {

            hataGoster(
                mesaj,
                "message-error",
                "Mesajınız en az 10 karakter olmalıdır."
            );

            formGecerli = false;

        }


        // Form dogru doldurulmussa

        if (formGecerli) {

            basariMesaji.textContent =
                "Form başarıyla doğrulandı. " +
                "Bu bir eğitim projesidir; mesaj gönderilmemiştir.";

            basariMesaji.hidden = false;

            form.reset();

        } else {

            const ilkHata = form.querySelector(".input-error");

            if (ilkHata) {
                ilkHata.focus();
            }

        }

    });

});
