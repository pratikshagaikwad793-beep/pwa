function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "admin123") {
    window.location.href = "dashboard.html";
  } else {
    alert("Wrong username or password");
  }
}

let data = localStorage.getItem("registrationData");

if (data) {
  let user = JSON.parse(data);
  document.getElementById("data").innerHTML = `
    <p><b>Registration ID:</b> ${user.registrationId}</p>
    <p><b>Name:</b> ${user.name}</p>
    <p><b>Mobile:</b> ${user.mobile}</p>
    <p><b>Email:</b> ${user.email}</p>
    <p><b>City:</b> ${user.city}</p>
  `;
}
