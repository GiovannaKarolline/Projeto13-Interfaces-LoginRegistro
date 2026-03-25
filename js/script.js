const container = document.querySelector(".container"),
ShowHide = document.querySelectorAll(".showHide"),
pwFields = document.querySelectorAll(".password"),
signUp = document.querySelector(".signup-link"),
login = document.querySelector(".login-link");

ShowHide.forEach((eyeIcon) => {
    eyeIcon.addEventListener("click", () => {
        pwFields.forEach((pwField) => {
        if (pwField.type === "password") {
            pwField.type = "text";
            ShowHide.forEach((icon) => {
                icon.textContent = "visibility_off";
            });
        } else {
            pwField.type = "password";
            ShowHide.forEach((icon) => {
                icon.textContent = "visibility";
            });
        }
        });
    });
});

signUp.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.add("active");
});

login.addEventListener("click", (e) => {
    e.preventDefault();
    container.classList.remove("active");
});