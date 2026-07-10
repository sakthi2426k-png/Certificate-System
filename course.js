function generateCourseCertificate() {

    if (
        document.getElementById("certificateNo").value === "" ||
        document.getElementById("issueDate").value === "" ||
        document.getElementById("studentName").value === "" ||
        document.getElementById("fatherName").value === "" ||
        document.getElementById("course").value === "" ||
        document.getElementById("academicYear").value === "" ||
        document.getElementById("completionDate").value === ""
    ) {
        alert("Please fill all the required fields.");
        return;
    }

    localStorage.setItem("certificateNo", document.getElementById("certificateNo").value);
    localStorage.setItem("issueDate", document.getElementById("issueDate").value);
    localStorage.setItem("studentName", document.getElementById("studentName").value);
    localStorage.setItem("fatherName", document.getElementById("fatherName").value);
    localStorage.setItem("gender", document.getElementById("gender").value);
    localStorage.setItem("course", document.getElementById("course").value);
    localStorage.setItem("academicYear", document.getElementById("academicYear").value);
    localStorage.setItem("completionDate", document.getElementById("completionDate").value);
    localStorage.setItem("result", document.getElementById("result").value);

    window.location.href = "course-preview.html";
}