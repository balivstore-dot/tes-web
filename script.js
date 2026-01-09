const form = document.getElementById("formAspirasi");
const list = document.querySelector("#listAspirasi ul");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value || "Anonim";
    const pesan = document.getElementById("pesan").value;

    const li = document.createElement("li");
    li.textContent = `${nama}: ${pesan}`;
    list.appendChild(li);

    form.reset();
});