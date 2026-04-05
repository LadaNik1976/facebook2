function sendData() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let service = document.getElementById("service").value;

  if (name === "" || phone === "") {
    alert("Заполните имя и телефон");
    return;
  }

  document.getElementById("msg").innerText =
    "Спасибо! Ваша заявка принята. Мы скоро свяжемся.";

  console.log(name, phone, service);
}