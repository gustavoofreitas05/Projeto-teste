
document.addEventListener("DOMContentLoaded", function () {
  const entrarLink = document.querySelector(".entrar");

  if (entrarLink) {
    entrarLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "login.html";
    });
  }
});
