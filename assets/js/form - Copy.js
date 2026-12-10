document.addEventListener("DOMContentLoaded", function () {
  // Create the popup form dynamically
  let popupForm = `
    <div id="popupFormContainer" class="modal fade" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content p-4 rounded shadow-lg">
          <div class="modal-header border-0">
            <h5 class="modal-title font-weight-bold text-primary designnn">Talk to Us</h5>
            <button type="button" class="close btn-close" id="closePopupBtn">

            </button>
          </div>
          <div class="modal-body">
            <form id="submit-to-google-sheet" class="needs-validation" novalidate>
              <div class="form-group">
                <input type="text" class="form-control rounded-pill px-3 mb-3" name="name" placeholder="Enter your name" required>
              </div>
              <div class="form-group">
                <input type="email" class="form-control rounded-pill px-3 mb-3" name="email" placeholder="Enter your email" required>
              </div>
              <div class="form-group">
                <textarea class="form-control rounded-lg px-3 mb-3" name="message" rows="3" placeholder="Type your message..." required></textarea>
              </div>
                <div class="form-group w-100 text-center ">
              <button type="submit" class="btn-four text-center  rounded-pill py-2 mt-3 design">Send Message</button>
              </div>
            </form>
            <p id="success-message" class="text-success mt-2 text-center font-weight-bold" style="display:none;">Thank you! Your message has been sent.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  // Append the form to the body
  document.body.insertAdjacentHTML("beforeend", popupForm);

  // Bootstrap modal fix (ensure it initializes properly)
  let popupFormContainer = document.getElementById("popupFormContainer");
  if (popupFormContainer) {
    $(popupFormContainer).modal({ show: false }); // Initialize modal
  }

  // Function to show the modal
  function showModal() {
    $("#popupFormContainer").modal("show");
  }

  // Function to hide the modal
  function hideModal() {
    $("#popupFormContainer").modal("hide");
  }

  // Show modal after 2 seconds if not already shown
  if (!localStorage.getItem("popupFormShown")) {
    setTimeout(() => {
      showModal();
      localStorage.setItem("popupFormShown", "true");
    }, 2000);
  }

  // Event delegation for dynamically added buttons
  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("showPopupBtn")) {
      showModal();
    }
  });

  // Handle close button click
  document.getElementById("closePopupBtn").addEventListener("click", hideModal);

  // Handle form submission
  let form = document.getElementById("submit-to-google-sheet");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;

      let formData = new FormData(form);
      const scriptURL =
        "https://script.google.com/macros/s/AKfycbxnKkEFb5iOJYA_1Qj5oYOtV8MdpZ8419UEBIjOIbOK-c9hLS8ohVo-NwTyFn64qCsB3Q/exec"; // Replace with your deployed script URL

      fetch(scriptURL, { method: "POST", body: formData })
        .then((response) => response.json())
        .then((data) => {
          if (data.result === "success") {
            Swal.fire("Done", "Submitted Successfully.", "success");
            form.reset();
            hideModal(); // Close modal after success
          } else {
            Swal.fire("Error", "Submission failed. Try again!", "error");
          }
        })
        .catch((error) => {
          Swal.fire(
            "Error",
            "Something went wrong. Please try again!",
            "error"
          );
          console.error("Error:", error);
        })
        .finally(() => {
          submitButton.disabled = false;
        });
    });
  }
});
