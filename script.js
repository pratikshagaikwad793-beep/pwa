let otp = "123456"; // demo OTP

function sendOTP() {
  alert("OTP sent: 123456 (Demo OTP)");
}

function verifyOTP() {
  let userOTP = document.getElementById("otp").value;

  if (userOTP === otp) {
    alert("OTP Verified");
    document.getElementById("submitBtn").disabled = false;
  } else {
    alert("Wrong OTP");
  }
}
document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page refresh

  // get form values
  let name = document.getElementById("fullName").value;
  let mobile = document.getElementById("mobile").value;
  let email = document.getElementById("email").value;
  let city = document.getElementById("city").value;

  // generate registration ID
  let regId = "REG-" + Math.floor(1000 + Math.random() * 9000);

  // save data in browser (localStorage)
  let userData = {
    registrationId: regId,
    name: name,
    mobile: mobile,
    email: email,
    city: city
  };

  localStorage.setItem("registrationData", JSON.stringify(userData));

  // success message
  alert("Registration Successful!\nYour Registration ID is: " + regId);

  // clear form
  document.getElementById("registrationForm").reset();
  document.getElementById("submitBtn").disabled = true;
});
