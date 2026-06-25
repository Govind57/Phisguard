function analyzeEmail() {

    let email =
        document
        .getElementById("emailText")
        .value
        .toLowerCase();

    let score = 0;

    const suspiciousWords = [
        "urgent",
        "verify",
        "click here",
        "password",
        "bank account",
        "winner",
        "lottery",
        "free money",
        "suspended",
        "limited time",
        "account locked",
        "otp"
    ];

    suspiciousWords.forEach(word => {
        if(email.includes(word)){
            score += 10;
        }
    });

    if(email.includes("http://")){
        score += 20;
    }

    if(email.includes(".xyz")){
        score += 20;
    }

    if(email.includes("login")){
        score += 10;
    }

    if(score > 100){
        score = 100;
    }

    let result =
        document.getElementById("result");

    let progressBar =
        document.getElementById("progressBar");

    progressBar.style.width = score + "%";

    if(score >= 60){

        result.innerHTML =
        "🚨 HIGH RISK PHISHING EMAIL<br><br>Risk Score: "
        + score + "%";

        result.style.color = "red";

    } else if(score >= 30){

        result.innerHTML =
        "⚠️ SUSPICIOUS EMAIL<br><br>Risk Score: "
        + score + "%";

        result.style.color = "orange";

    } else {

        result.innerHTML =
        "✅ SAFE EMAIL<br><br>Risk Score: "
        + score + "%";

        result.style.color = "#00ff88";
    }
}