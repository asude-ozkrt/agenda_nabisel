// ===== CANLI SAAT =====

// saati ve tarihi ekrana yazan fonksiyon
function updateClock() {
    // new Date() çalıştığı andaki tarih ve saati verir
    const now = new Date();

    // "tr-TR" Türkçe biçim demek, örneğin 14:32:05
    const timeText = now.toLocaleTimeString("tr-TR");

    // örneğin: Perşembe, 3 Aralık
    const dateText = now.toLocaleDateString("tr-TR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

    // HTML'deki id'si clock_time ve clock_date olan yerleri bul
    const timeBox = document.getElementById("clock_time");
    const dateBox = document.getElementById("clock_date");

    // textContent ile içlerine yazıyı koy
    timeBox.textContent = timeText;
    dateBox.textContent = dateText;
}

// sayfa açılır açılmaz bir kere çalıştır (yoksa ilk saniye boş görünür)
updateClock();

// sonra her 1000 milisaniyede (1 saniye) bir tekrar çalıştır
setInterval(updateClock, 1000);


// ===== HIZLI NOT =====

// HTML'deki elemanları bul ve değişkenlere koy
const noteInput = document.getElementById("quick_note");
const saveButton = document.getElementById("save_note");
const noteMessage = document.getElementById("note_message");

// sayfa açılınca daha önce kaydedilmiş not varsa kutuya geri yaz
// getItem kayıt yoksa null verir, o zaman || sayesinde boş yazı kullanılır
noteInput.value = localStorage.getItem("quick_note") || "";

// mesajı ekranda gösteren yardımcı fonksiyon
// text: yazılacak mesaj, className: renk için css sınıfı
function showMessage(text, className) {
    noteMessage.textContent = text;
    noteMessage.className = className;
}

// save butonuna tıklanınca çalışacak kısım
saveButton.addEventListener("click", function () {
    // trim() baştaki ve sondaki boşlukları siler
    // böylece sadece boşluk yazılırsa da not boş sayılır
    const noteText = noteInput.value.trim();

    // doğrulama: not boşsa kaydetme, hata göster ve fonksiyondan çık
    if (noteText === "") {
        showMessage("Not boş olamaz!", "message_error");
        return;
    }

    // not doluysa tarayıcının hafızasına (localStorage) kaydet
    // anahtar: "quick_note", değer: yazdığımız not
    localStorage.setItem("quick_note", noteText);
    showMessage("Not kaydedildi.", "message_ok");
});