function generateSerialNumber() {

    let lastNumber = localStorage.getItem("lastTCNumber");

    if (!lastNumber) {
        lastNumber = 1;
    } else {
        lastNumber = parseInt(lastNumber) + 1;
    }

    localStorage.setItem("lastTCNumber", lastNumber);

    const year = new Date().getFullYear();

    const serial = "RAAK/TC/" + year + "/" + String(lastNumber).padStart(4, "0");

    document.getElementById("serialNumber").value = serial;
}

window.onload = generateSerialNumber;

function generateTC() {

    localStorage.setItem("serialNumber", document.getElementById("serialNumber").value);
    localStorage.setItem("admissionNumber", document.getElementById("admissionNumber").value);
    localStorage.setItem("studentName", document.getElementById("studentName").value);
    localStorage.setItem("fatherName", document.getElementById("fatherName").value);
    localStorage.setItem("motherName", document.getElementById("motherName").value);
    localStorage.setItem("dob", document.getElementById("dob").value);
    localStorage.setItem("course", document.getElementById("course").value);
    localStorage.setItem("academicYear", document.getElementById("academicYear").value);
    localStorage.setItem("conduct", document.getElementById("conduct").value);
    localStorage.setItem("gender", document.getElementById("gender").value);
localStorage.setItem("nationalityReligion", document.getElementById("nationalityReligion").value);
localStorage.setItem("communityCaste", document.getElementById("communityCaste").value);
localStorage.setItem("dateOfAdmission", document.getElementById("dateOfAdmission").value);
localStorage.setItem("dateLeftCollege", document.getElementById("dateLeftCollege").value);
localStorage.setItem("reasonForLeaving", document.getElementById("reasonForLeaving").value);
localStorage.setItem("identificationMark1", document.getElementById("identificationMark1").value);
localStorage.setItem("identificationMark2", document.getElementById("identificationMark2").value);

    window.location.href = "tc-preview.html";

}
localStorage.getItem("communityCaste");

document.getElementById("pAdmissionDate").innerHTML =
localStorage.getItem("dateOfAdmission");



    window.location.href = "tc-preview.html";

