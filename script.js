const pilkarze = [
["Lionel Messi 👑🐐", "Argentyński geniusz o niesamowitej kontroli piłki i wyjątkowym dryblingu. Zdobył wiele trofeów indywidualnych i drużynowych, inspirując miliony kibiców.", "messi.jpg"],
["Cristiano Ronaldo", "Prawdziwa maszyna do strzelania goli, znana z ciężkiej pracy i przygotowania fizycznego. Grał w największych klubach świata i bił rekord za rekordem.", "img/ronaldo.jpg"],
["Robert Lewandowski", "Kapitan reprezentacji Polski oraz jeden z najlepszych napastników swojego pokolenia. Słynie ze skuteczności, ustawiania się i profesjonalizmu.", "img/lewy.jpg"],
["Kylian Mbappe", "Niezwykle szybki Francuz, który potrafi jednym sprintem odmienić losy meczu. Już jako młody zawodnik zdobył mistrzostwo świata.", "img/mbappe.jpg"],
["Erling Haaland", "Potężny fizycznie napastnik o imponującej skuteczności pod bramką. Regularnie trafia do siatki i bije rekordy strzeleckie.", "img/haaland.jpg"],
["Neymar", "Brazylijski wirtuoz techniki, który zachwyca dryblingiem i kreatywnością. Jest jednym z najbardziej efektownych graczy na świecie.", "img/neymar.jpg"],
["Michał Pazdan", "Obrońca znany z waleczności i świetnych występów na Euro 2016. Dla wielu kibiców stał się symbolem poświęcenia na boisku.", "img/pazdan.jpg"],
["Lamine Yamal", "Jeden z największych talentów młodego pokolenia. Mimo wieku pokazuje ogromną dojrzałość i odwagę w grze.", "img/yamal.jpg"],
["Raphinha", "Dynamiczny skrzydłowy, który potrafi tworzyć przewagę szybkością i techniką. Często decyduje się na odważne akcje ofensywne.", "img/raphinha.jpg"],
["Pedri", "Bardzo inteligentny pomocnik o świetnym przeglądzie pola. Potrafi kontrolować tempo gry i tworzyć sytuacje kolegom.", "img/pedri.jpg"],
["Virgil van Dijk", "Uważany za jednego z najlepszych obrońców świata. Imponuje siłą, spokojem oraz doskonałą grą w powietrzu.", "img/vandijk.jpg"],
["Mohamed Salah", "Szybki, dynamiczny i niezwykle bramkostrzelny zawodnik. Od lat jest kluczową postacią swojej drużyny.", "img/salah.jpg"],
["Harry Kane", "Kompletny napastnik, który potrafi zarówno strzelać, jak i kreować akcje. Jest liderem i kapitanem swojej reprezentacji.", "img/kane.jpg"],
["Jamal Musiala", "Młody zawodnik o ogromnym talencie i świetnej technice użytkowej. Wyróżnia się kreatywnością i odwagą.", "img/musiala.jpg"]
];

const cytaty = [
"Trening czyni mistrza.",
"Nigdy się nie poddawaj.",
"Talent to nie wszystko – liczy się praca.",
"Każdy mecz to nowa historia.",
"Zwycięstwo zaczyna się w głowie."
];
const miejsceCytatu = document.getElementById("haslo");
miejsceCytatu.textContent = cytaty[Math.floor(Math.random() * cytaty.length)]


const miejsceKart = document.getElementById("miejsceKart");
const szukaj = document.getElementById("szukaj");
const liczbaWynikow = document.getElementById("liczbawynikow");
const przyciskSortuj = document.getElementById("przycisksortuj");
const wpiszLogin = document.getElementById("wpiszlogin");
const przyciskLogin = document.getElementById("przycisklogin");
const wiadomosc = document.getElementById("wiadomosc");
const przyciskMotyw = document.getElementById("przyciskmotyw");


function pokazKarty(lista) {
miejsceKart.innerHTML = "";
for (let i = 0; i < lista.length; i++) {
const pilkarz = lista[i];

const karta = `<div class="karta">
<img src="${pilkarz[2]}" alt="${pilkarz[0]}">
<div class="kartaTresc">
<h3>${pilkarz[0]}</h3>
<p>${pilkarz[1]}</p>
</div>
</div>`

miejsceKart.innerHTML += karta
}
liczbaWynikow.textContent = "Wyników: " + lista.length
};

pokazKarty(pilkarze);

szukaj.addEventListener("input", function () {
const tekst = szukaj.value.toLowerCase()
const przefiltrowani = pilkarze.filter(function (p) {
return p[0].toLowerCase().includes(tekst)
});
pokazKarty(przefiltrowani)
});

przyciskSortuj.addEventListener("click", function () {
pilkarze.sort(function (a, b) {
if (a[0]> b[0]) return 1
if (a[0] < b[0]) return -1
return 0
});

pokazKarty(pilkarze);
});

przyciskLogin.addEventListener("click", function () {
const login = wpiszLogin.value.trim();

if (login === "") {
wiadomosc.textContent = "Uzupełnij login!";
wiadomosc.style.color = "red"
}
else{
wiadomosc.textContent = "Witaj " + login + "!";
wiadomosc.style.color = "green"
}
});

przyciskMotyw.addEventListener("click", function () {
if (document.body.className === "ciemny") {
document.body.className = ""
} 
else {
document.body.className = "ciemny";
}
});
