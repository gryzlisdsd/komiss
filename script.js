const data = {

suv: [
{ name:"BMW X5", price:250000, short:"Luksusowy SUV", long:"BMW X5...", img:"bmwx5" },
{ name:"Audi Q7", price:270000, short:"Rodzinny SUV", long:"Audi Q7...", img:"AudiQ7" },
{ name:"Mercedes GLE", price:300000, short:"Premium SUV", long:"Mercedes GLE...", img:"mercedesGLE" }
],

sedan: [
{ name:"Audi A4", price:150000, short:"Sedan miejski", long:"Audi A4...", img:"audia4" },
{ name:"BMW 3", price:160000, short:"Sport sedan", long:"BMW 3...", img:"bmw3" },
{ name:"Mercedes C", price:170000, short:"Premium sedan", long:"Mercedes C...", img:"MercedesC" }
],

van: [
{ name:"VW Transporter", price:140000, short:"Van użytkowy", long:"VW Transporter...", img:"VWTrans" },
{ name:"Mercedes Vito", price:180000, short:"Van biznes", long:"Mercedes Vito...", img:"Vito" },
{ name:"Ford Transit", price:120000, short:"Van roboczy", long:"Ford Transit...", img:"Transit" }
],

truck: [
{ name:"MAN TGX", price:350000, short:"Ciężarowy", long:"MAN TGX...", img:"MAN" },
{ name:"Volvo FH", price:380000, short:"Premium truck", long:"Volvo FH...", img:"Volvo" },
{ name:"Scania R", price:400000, short:"Top truck", long:"Scania R...", img:"Scania" }
],

hatchback: [
{ name:"VW Golf", price:90000, short:"Miejski", long:"VW Golf...", img:"Golf" },
{ name:"Ford Focus", price:85000, short:"Ekonomiczny", long:"Ford Focus...", img:"focus" },
{ name:"Opel Astra", price:80000, short:"Popularny", long:"Opel Astra...", img:"astra" }
],

combi: [
{ name:"BMW 5 Touring", price:220000, short:"Combi premium", long:"BMW 5 Touring...", img:"bmw5" },
{ name:"Audi A6 Avant", price:240000, short:"Premium combi", long:"Audi A6 Avant...", img:"audia6" },
{ name:"Skoda Superb", price:130000, short:"Praktyczne combi", long:"Skoda Superb...", img:"superb" }
]

};

/* ===== NAV ===== */
function go(cat){
location.href="category.html?cat="+cat;
}

/* ===== CATEGORY ===== */
if(document.getElementById("cars")){

const cat = new URLSearchParams(location.search).get("cat");

if(!data[cat]){
document.getElementById("cars").innerHTML = "<h2>Brak kategorii</h2>";
}else{

data[cat].forEach(car=>{

let div = document.createElement("div");
div.className = "card";

/* ❗ BEZ images/ */
div.innerHTML = `
<img src="${car.img}_1.jpg">
<h3>${car.name}</h3>
<p>${car.short}</p>
`;

div.onclick = ()=>{
localStorage.setItem("car", JSON.stringify(car));
location.href="car.html";
};

document.getElementById("cars").appendChild(div);

});

}
}

/* ===== CAR ===== */
if(document.getElementById("name")){

let car = JSON.parse(localStorage.getItem("car"));

document.getElementById("name").innerText = car.name;
document.getElementById("short").innerText = car.short;
document.getElementById("long").innerText = car.long;

/* ❗ BEZ images/ */
let images = [
`${car.img}_1.jpg`,
`${car.img}_2.jpg`,
`${car.img}_3.jpg`
];

let i = 0;

function update(){
document.getElementById("img1").src = images[i];
document.getElementById("img2").src = images[(i+1)%3];
document.getElementById("img3").src = images[(i+2)%3];
}

update();

setInterval(()=>{
i = (i+1)%3;
update();
},3000);

/* ===== CALC ===== */
window.calc = function(){

let base = car.price;
let mods = 0;

document.querySelectorAll("input[type=checkbox]:checked")
.forEach(x=>mods += +x.value);

document.getElementById("price").innerText = (base + mods) + " zł";

localStorage.setItem("price", base + mods);
};

/* ===== RESERVE ===== */
window.reserve = function(){

let type = document.getElementById("orderType").value;

let name = document.getElementById("fullName").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;

if(!name || !email || !phone){
alert("Uzupełnij dane");
return;
}

let base = +localStorage.getItem("price") || car.price;
let total = base;

if(type === "buy"){
localStorage.setItem("final", total);
localStorage.setItem("type", "Zakup");
location.href="reservation.html";
return;
}

let d1 = new Date(document.getElementById("pickupDate").value);
let d2 = new Date(document.getElementById("returnDate").value);

let days = Math.ceil((d2 - d1)/(1000*60*60*24));

if(days <= 0){
alert("Błędne daty");
return;
}

let rent = days * 500;
if(days > 5) rent *= 0.9;

total += rent;

localStorage.setItem("days", days);
localStorage.setItem("rent", rent);
localStorage.setItem("final", total);
localStorage.setItem("type", "Rezerwacja");

location.href="reservation.html";

};

}