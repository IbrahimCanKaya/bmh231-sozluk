let kavramlar = [];

const durumMesaji = document.getElementById("durum");
const kartKapsayici = document.getElementById("kart-listesi");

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
}

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    durumMesaji.textContent = "";
    kartlariCiz(kavramlar);
  } catch (hata) {
    durumMesaji.textContent = "Kavramlar yüklenemedi. Sayfayı yenilemeyi dene. Hata: " + hata.message;
  }
}

kavramlariYukle();
