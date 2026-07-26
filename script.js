    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    const reservationModal = document.querySelector(".reservation-modal");
    const reservationForm = document.querySelector(".reservation-form");
    const formStatus = document.querySelector(".form-status");
    const successModal = document.querySelector(".success-modal");
    const unavailableModal = document.querySelector(".unavailable-modal");

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    document.querySelectorAll("[data-open-reservation]").forEach((button) => {
      button.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        formStatus.textContent = "";
        formStatus.classList.remove("is-error");
        reservationModal.showModal();
      });
    });

    document.querySelector("[data-close-reservation]").addEventListener("click", () => {
      reservationModal.close();
    });

    reservationModal.addEventListener("click", (event) => {
      if (event.target === reservationModal) {
        reservationModal.close();
      }
    });

    document.querySelectorAll("[data-close-message]").forEach((button) => {
      button.addEventListener("click", () => {
        button.closest("dialog").close();
      });
    });

    [successModal, unavailableModal].forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          modal.close();
        }
      });
    });

    reservationForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = reservationForm.querySelector("button[type='submit']");
      const formData = new FormData(reservationForm);

      submitButton.disabled = true;
      formStatus.textContent = "Sending reservation request...";
      formStatus.classList.remove("is-error");

      try {
        const response = await fetch(reservationForm.action, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Form submission failed");
        }

        reservationForm.reset();
        formStatus.textContent = "";
        reservationModal.close();
        successModal.showModal();
      } catch (error) {
        formStatus.textContent = "";
        formStatus.classList.add("is-error");
        reservationModal.close();
        unavailableModal.showModal();
      } finally {
        submitButton.disabled = false;
      }
    });
