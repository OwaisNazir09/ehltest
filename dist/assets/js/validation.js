$("#contactsub").on("submit", (e) => {
  if (document.getElementById("contact-name").value == "") {
    e.preventDefault();
    document.getElementById("namemessage").innerHTML = "*Name can't be empty";
  } else {
    document.getElementById("namemessage").innerHTML = "";
  }
  if (document.getElementById("contact-phone").value == "") {
    e.preventDefault();
    document.getElementById("phonemessage").innerHTML =
      "Please enter proper 10 digit no.";
  } else {
    document.getElementById("phonemessage").innerHTML = "";
  }

  if (document.getElementById("contact-email").value == "") {
    e.preventDefault();
    document.getElementById("emailmessage").innerHTML = "*Email can't be empty";
  } else {
    document.getElementById("emailmessage").innerHTML = "";
  }

  if (document.getElementById("contact-message").value == "") {
    e.preventDefault();
    document.getElementById("message").innerHTML = "*Please enter your query";
  } else {
    document.getElementById("message").innerHTML = "";
  }
});
