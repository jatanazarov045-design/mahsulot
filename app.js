const products = [
  { id: 1, name: "Non", price: 4000, category: "Oziq-ovqat" },
  { id: 2, name: "Sut", price: 9000, category: "Oziq-ovqat" },
  { id: 3, name: "Shakar", price: 14000, category: "Oziq-ovqat" },
  { id: 4, name: "Daftar", price: 6000, category: "Kantselyariya" },
  { id: 5, name: "Ruchka", price: 3000, category: "Kantselyariya" },
];

const productBody = document.getElementById("productBody");
const searchInput = document.getElementById("search");
const resetBtn = document.getElementById("resetBtn");

function formatSum(number) {
  return new Intl.NumberFormat("uz-UZ").format(number) + " so'm";
}

function render(list) {
  productBody.innerHTML = "";

  if (list.length === 0) {
    productBody.innerHTML = `<tr><td colspan="4">Hech narsa topilmadi</td></tr>`;
    return;
  }

  list.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.name}</td>
      <td>${formatSum(p.price)}</td>
      <td>${p.category}</td>
    `;
    productBody.appendChild(tr);
  });
}


render(products);


searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase().trim();
  const filtered = products.filter(p => p.name.toLowerCase().includes(text));
  render(filtered);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  render(products);
});
