
const topoBtn = document.getElementById("topo-btn");

window.addEventListener("scroll", () => {
  topoBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

topoBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


const corBtn = document.getElementById("cor-btn");
corBtn.addEventListener("click", () => {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "black" ? "#0f172a" : "black";
});


const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !mensagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  const numero = "5581999528766";
  const texto = `Olá, me chamo ${nome}. ${mensagem}`;
  const textoFormatado = encodeURIComponent(texto);
  const link = `https://wa.me/${numero}?text=${textoFormatado}`;

  window.open(link, "_blank");
  formulario.reset();
});
