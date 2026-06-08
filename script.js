function login() {
  var logado = 0;
  var Usuario = document.getElementById("Usuario").value;
  var senha = document.getElementById("senha").value;

  if (Usuario == "admin!" && senha == "123456") {
    window.location.href = "game_mania.html";
    logado = 1;
  }
  if (logado == 0) {
    alert("Acesso negado. Dados incorretos!");
  }
}
function cadastro() {
  alert("Cadastro com sucesso");
  window.location.href = "game_mania.html";
}
