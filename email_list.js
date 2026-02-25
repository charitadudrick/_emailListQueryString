"use strict";

const $ = (id) => document.getElementById(id);
function joinList(evt) {
    // 1. STOP THE ADVANCEMENT
    // The browser is now locked on this page.
    evt.preventDefault(); 
    console.log("Form advancement stopped. Starting validation...");

    const email1 = $("email_address1").value;
    const email2 = $("email_address2").value;
    const firstName = $("first_name").value;
    
    let errorMessage = "";

    // 2. THE INADVERTENT ERROR (The "Freeze" Trigger)
    // We refer to 'emailAddress1' instead of 'email1'.
    // Since 'emailAddress1' is undefined, the script throws a ReferenceError and DIES.
    if (email1 ===  "") { 
        errorMessage = "Email address is required";
         $("email_address1").focus();
    }  
    else if (!isValidEmail(email1)) {
        errorMessage = "Please enter a valid email address.";
        $("email_address1").focus();
    }
    else if (email2 === "") {
        errorMessage = "Please confirm your email address.";
          $("email_address2").focus()
    }
     else if (email2 != email1) {
        errorMessage = "Email address entries must match";
    } 
    else if (firstName === "") {
        errorMessage = "First name entry required";
        $("first_name").focus();
    }

    // 3. THE SILENCE
    // Because the script crashed above, the browser never reaches this line.
    // The user never sees an error message, so the form looks "frozen."
    if (errorMessage !== "") { 
        $("error_message").textContent = errorMessage;
    } else {
        $("error_message").textContent = "";
        $("email_form").submit();
    }
};

function clearForm() {
    $("email_form").reset();
    $("error_message").textContent = "";
    $("email_address1").focus();
};

function isValidEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
  /* 
  onsole.log(isValidEmail("hello@example.com")); // true
  console.log(isValidEmail("invalid-email@"));    // false
  console.log(isValidEmail("user@domain.co.uk")); // true
  */
};


    // Correct ID ensures the listener is successfully added.
    
    document.addEventListener("DOMContentLoaded", () => {
    const emailForm = $("email_form");
    const clearBtn = $("clear_btn");

    if (emailForm) {
        emailForm.addEventListener("submit", joinList);
    }
    
    if (clearBtn) {
        clearBtn.addEventListener("click", clearForm);
    }
    
    $("email_address1").focus();
});
   