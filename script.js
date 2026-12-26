const url = "https://fakestoreapi.com" + "/products";
let kiyimlar = [];
let savatcha = JSON.parse(localStorage.getItem("savatcha")) || [];

class Mahsulot {
    constructor(nomi, narxi, razmer) {
        this.id = Date.now();
        this.nomi = nomi;
        this.narxi = narxi;
        this.razmer = razmer;
    }
}

async function yuklash() {
    const xabar = document.getElementById("statusMessage");
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Xato!");
        const data = await res.json();
        kiyimlar = data.filter(item => item.category === "men's clothing");
        chiqarish(kiyimlar);
    } catch (err) {
        xabar.textContent = "Ma'lumot yuklanmadi! Internetni tekshiring.";
    }
}

function chiqarish(royxat) {
    const box = document.getElementById("productsList");
    box.innerHTML = "";
    royxat.forEach(item => {
        box.innerHTML += `
            <div class="card">
                <img src="${item.image}" alt="${item.title}">
                <h4>${item.title}</h4>
                <p>${item.price} $</p>
                <select id="razmer-${item.id}">
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                </select>
                <button onclick="qoshish(${item.id})">Qo'shish</button>
            </div>`;
    });
}

function qoshish(id) {
    const tovar = kiyimlar.find(item => item.id === id);
    const razmer = document.getElementById(`razmer-${id}`).value;
    savatcha.push(new Mahsulot(tovar.title, tovar.price, razmer));
    saqlash();
}

function ochirish(id) {
    savatcha = savatcha.filter(item => item.id !== id);
    saqlash();
}

function saqlash() {
    localStorage.setItem("savatcha", JSON.stringify(savatcha));
    const list = document.getElementById("cartList");
    list.innerHTML = "";
    let jami = 0;

    savatcha.forEach(item => {
        jami += item.narxi;
        list.innerHTML += `
            <div class="cart-item">
                <span>${item.nomi} (${item.razmer}) - ${item.narxi}$</span>
                <button class="delete-btn" onclick="ochirish(${item.id})">X</button>
            </div>`;
    });
    document.getElementById("totalPrice").textContent = Math.round(jami);
}

function filterProducts() {
    const text = document.getElementById("searchInput").value.toLowerCase();
    chiqarish(kiyimlar.filter(item => item.title.toLowerCase().includes(text)));
}

function filterByPrice(tur) {
    if (tur === "cheap") chiqarish(kiyimlar.filter(i => i.price <= 50));
    else if (tur === "expensive") chiqarish(kiyimlar.filter(i => i.price > 50));
    else chiqarish(kiyimlar);
}

function checkout() {
    if (savatcha.length === 0) return alert("Savatcha bo'sh!");
    alert("Buyurtma qabul qilindi!");
    savatcha = [];
    saqlash();
}

yuklash();
saqlash();
