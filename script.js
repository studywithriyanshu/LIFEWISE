/* =====================================
   LIFEWISE - SMART FUTURE ASSISTANT
   Created By: Riyanshu Kumar
   Main JavaScript File
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. CURRENT YEAR
    const yearElements = document.querySelectorAll("#currentYear");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // 2. DARK MODE
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        const savedTheme = localStorage.getItem("lifewiseTheme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const currentTheme =
                document.body.classList.contains("light-mode")
                    ? "light"
                    : "dark";

            localStorage.setItem("lifewiseTheme", currentTheme);
        });
    }


    // 3. WEBSITE SEARCH
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase();

            const cards = document.querySelectorAll(".feature-card");

            cards.forEach(function (card) {

                const cardText = card.textContent.toLowerCase();

                if (cardText.includes(searchText)) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }

            });
        });
    }


    // 4. EDUCATION PAGE
    const classSelect = document.getElementById("classSelect");
    const subjectSelect = document.getElementById("subjectSelect");
    const chapterSelect = document.getElementById("chapterSelect");
    const languageSelect = document.getElementById("languageSelect");
    const notesContainer = document.getElementById("notesContainer");

    function setOptions(select, items, placeholder) {

        if (!select) return;

        select.innerHTML = "";

        const firstOption = document.createElement("option");
        firstOption.value = "";
        firstOption.textContent = placeholder;

        select.appendChild(firstOption);

        items.forEach(function (item) {

            const option = document.createElement("option");

            option.value = item;
            option.textContent = item;

            select.appendChild(option);

        });
    }


    function showMessage(message) {

        if (notesContainer) {
            notesContainer.textContent = message;
        }
    }


    if (
        classSelect &&
        subjectSelect &&
        chapterSelect &&
        languageSelect &&
        notesContainer
    ) {

        // Check whether notes.js loaded correctly
        if (typeof LIFEWISE_NOTES === "undefined") {

            showMessage(
                "Notes database नहीं मिली। कृपया notes.js का नाम और script loading order जाँचें।"
            );

        } else {

            // Load Classes
            const classes = getLifewiseClasses();

            setOptions(
                classSelect,
                classes,
                "Choose Class"
            );


            // Class Change
            classSelect.addEventListener("change", function () {

                const classNo = classSelect.value;

                setOptions(
                    subjectSelect,
                    [],
                    "Choose Subject"
                );

                setOptions(
                    chapterSelect,
                    [],
                    "Choose Chapter"
                );

                showMessage("अब Subject चुनें।");

                if (!classNo) return;

                const subjects = getLifewiseSubjects(classNo);

                setOptions(
                    subjectSelect,
                    subjects,
                    "Choose Subject"
                );

            });


            // Subject Change
            subjectSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;

                setOptions(
                    chapterSelect,
                    [],
                    "Choose Chapter"
                );

                showMessage("अब Chapter चुनें।");

                if (!classNo || !subject) return;

                const chapters = getLifewiseChapters(
                    classNo,
                    subject
                );

                setOptions(
                    chapterSelect,
                    chapters,
                    "Choose Chapter"
                );

            });


            // Chapter Change
            chapterSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;
                const chapter = chapterSelect.value;
                const language = languageSelect.value || "both";

                if (!classNo || !subject || !chapter) {
                    showMessage("कृपया Class, Subject और Chapter चुनें।");
                    return;
                }

                showLifewiseNotes(
                    classNo,
                    subject,
                    chapter,
                    language
                );

            });


            // Language Change
            languageSelect.addEventListener("change", function () {

                const classNo = classSelect.value;
                const subject = subjectSelect.value;
                const chapter = chapterSelect.value;
                const language = languageSelect.value;

                if (classNo && subject && chapter) {

                    showLifewiseNotes(
                        classNo,
                        subject,
                        chapter,
                        language
                    );

                }

            });

        }
    }


    // 5. SIGN IN DEMO
    const signInForm = document.getElementById("signInForm");

    if (signInForm) {

        signInForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameInput = document.getElementById("userName");
            const emailInput = document.getElementById("userEmail");

            if (!nameInput || !emailInput) return;

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            if (!name || !email) {
                alert("Please fill all details.");
                return;
            }

            // Demo only: do not store passwords or sensitive information.
            localStorage.setItem("lifewiseUserName", name);

            alert("Welcome to LIFEWISE, " + name + "!");

            window.location.href = "index.html";

        });
    }


    // 6. SHOW USER NAME
    const welcomeUser = document.getElementById("welcomeUser");

    if (welcomeUser) {

        const savedName = localStorage.getItem("lifewiseUserName");

        if (savedName) {
            welcomeUser.textContent = "Welcome, " + savedName + "!";
        }

    }


    // 7. SIGN OUT
    const signOutButton = document.getElementById("signOutButton");

    if (signOutButton) {

        signOutButton.addEventListener("click", function () {

            localStorage.removeItem("lifewiseUserName");

            alert("You have signed out.");

            window.location.href = "index.html";

        });

    }


    // 8. BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});