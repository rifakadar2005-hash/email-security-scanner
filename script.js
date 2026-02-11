function checkSecurity() {

    let email = document.getElementById("email").value;
    let content = document.getElementById("content").value;
    let result = document.getElementById("result");

    // Email format validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        result.innerHTML = "❌ Invalid Email Format!";
        result.style.color = "yellow";
        return;
    }

    // Suspicious keyword detection
    let suspiciousWords = ["free money", "urgent", "click here", "lottery", "password"];

    let detected = suspiciousWords.some(word =>
        content.toLowerCase().includes(word)
    );

    if (detected) {
        result.innerHTML = "⚠ Phishing Alert! Suspicious content detected!";
        result.style.color = "red";
    } else {
        result.innerHTML = "✅ Email appears safe.";
        result.style.color = "lightgreen";
    }
}