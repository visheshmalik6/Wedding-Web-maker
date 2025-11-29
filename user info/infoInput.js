document.getElementById("infoForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        partner1: partner1.value,
        partner2: partner2.value,
        date: date.value,
        venue: venue.value,
        address: address.value,
        rsvpDate: rsvpDate.value,
        email: email.value
    };

    localStorage.setItem("weddingData", JSON.stringify(data));

    window.location.href = "../preview page/preview.html";
});