function selectEvent(event) {
  localStorage.setItem("event", event);
  window.location.href = "payment.html";
}
function goToForm() {
  window.location.href = "form.html";
}
function submitForm() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let event = localStorage.getItem("event");

  let data = { name, phone, event };

  localStorage.setItem("user", JSON.stringify(data));

  window.location.href = "success.html";
}