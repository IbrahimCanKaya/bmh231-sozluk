let kavramlar = [];
let aramaMetni = "";
let seciliHafta = "tumu";

const durumMesaji = document.getElementById("durum");
const sonucSayisi = document.getElementById("sonuc-sayisi");
const kartKapsayici = document.getElementById("kart-listesi");
const aramaKutusu = document.getElementById("arama-kutusu");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");
const temaDugmesi = document.getElementById("tema-dugmesi");

function kartOlustur(kavram) {
  const kart = document.createElement("article");
  kart.className = "kart";

  const baslik = document.createElement("h2");
  baslik.textContent = kavram.terim + " ";
  const ingilizce = document.createElement("span");
  ingilizce.className = "ingilizce";
  ingilizce.textContent = kavram.ingilizce;
  baslik.appendChild(ingilizce);

  const etiket = document.createElement("p");
  etiket.className = "etiket";
  etiket.textContent = "Hafta " + kavram.hafta;

  const tanim = document.createElement("p");
  tanim.textContent = kavram.tanim;

  const ornek = document.createElement("p");
  ornek.className = "ornek";
  const ornekBaslik = document.createElement("strong");
  ornekBaslik.textContent = "Örnek:";
  ornek.appendChild(ornekBaslik);
  ornek.append(" " + kavram.ornek);

  kart.append(baslik, etiket, tanim, ornek);
  return kart;
}

function kartlariCiz(liste) {
  kartKapsayici.replaceChildren();
  liste.forEach(function (kavram) {
    kartKapsayici.appendChild(kartOlustur(kavram));
  });
  sonucSayisi.textContent = liste.length + " kavram gösteriliyor";
  if (liste.length === 0) {
    durumMesaji.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durumMesaji.textContent = "";
  }
}

function listeyiGuncelle() {
  if (kavramlar.length === 0) return;
  const aranan = aramaMetni.trim().toLocaleLowerCase("tr");
  const sonuc = kavramlar.filter(function (kavram) {
    const haftaUyuyor = seciliHafta === "tumu" || kavram.hafta === Number(seciliHafta);
    const terim = kavram.terim.toLocaleLowerCase("tr");
    const tanim = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUyuyor = terim.includes(aranan) || tanim.includes(aranan);
    return haftaUyuyor && aramaUyuyor;
  });
  kartlariCiz(sonuc);
}

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    durumMesaji.textContent = "";
    listeyiGuncelle();
  } catch (hata) {
    durumMesaji.textContent = "Kavramlar yüklenemedi. Sayfayı yenilemeyi dene. Hata: " + hata.message;
  }
}

aramaKutusu.addEventListener("input", function () {
  aramaMetni = aramaKutusu.value;
  listeyiGuncelle();
});

haftaDugmeleri.forEach(function (dugme) {
  dugme.addEventListener("click", function () {
    seciliHafta = dugme.dataset.hafta;
    haftaDugmeleri.forEach(function (digeri) {
      const secili = digeri === dugme;
      digeri.classList.toggle("secili", secili);
      digeri.setAttribute("aria-pressed", secili);
    });
    listeyiGuncelle();
  });
});

temaDugmesi.addEventListener("click", function () {
  const koyu = document.body.classList.toggle("koyu");
  temaDugmesi.textContent = koyu ? "Açık tema" : "Koyu tema";
  temaDugmesi.setAttribute("aria-pressed", koyu);
});

kavramlariYukle();
