// GREEN BEANS CAFE CASE STUDY MODAL

const caseButton = document.getElementById("caseButton");
const caseModal = document.getElementById("caseModal");

const closeModal = document.getElementById("closeModal");
const closeModalBottom = document.getElementById("closeModalBottom");


function openCaseModal() {

    caseModal.classList.remove(
        "opacity-0",
        "invisible"
    );

    caseModal.classList.add(
        "opacity-100",
        "visible"
    );

    document.body.classList.add("modal-open");

}


function closeCaseModal() {

    caseModal.classList.remove(
        "opacity-100",
        "visible"
    );

    caseModal.classList.add(
        "opacity-0",
        "invisible"
    );

    document.body.classList.remove("modal-open");

}


// OPEN MODAL
if (caseButton && caseModal) {

    caseButton.addEventListener("click", openCaseModal);

}


// CLOSE USING TOP BUTTON
if (closeModal) {

    closeModal.addEventListener("click", closeCaseModal);

}


// CLOSE USING BOTTOM BUTTON
if (closeModalBottom) {

    closeModalBottom.addEventListener("click", closeCaseModal);

}


// CLOSE WHEN CLICKING OUTSIDE MODAL
if (caseModal) {

    caseModal.addEventListener("click", function (event) {

        if (event.target === caseModal) {

            closeCaseModal();

        }

    });

}


// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && caseModal) {

        closeCaseModal();

    }

});