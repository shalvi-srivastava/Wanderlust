// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  "use strict";

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll(".needs-validation");

  // Loop over them and prevent submission
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false
    );
  });
})();
const form = document.getElementById("reviewForm");
form.addEventListener("submit", function (e) {
  const checked = document.querySelector(
    'input[name="review[rating]"]:checked'
  );
  if (!checked) {
    e.preventDefault();
    document.getElementById("ratingError").style.display = "block";
  }
});
// const isValid = document.querySelectorAll(".is-valid");
// if(isValid.classList.contains(""))