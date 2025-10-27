const form = document.getElementById("formContato");
  const statusMsg = document.getElementById("statusMsg");

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // impede o recarregamento da página
    statusMsg.textContent = "Enviado com sucesso!";
    form.reset(); // limpa os campos
    // esconde a mensagem depois de alguns segundos:
    setTimeout(() => { statusMsg.textContent = ""; }, 3000);
  });