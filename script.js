async function getHelp() {
    const classLevel = document.getElementById("class").value;
    const subject = document.getElementById("subject").value;
    const problem = document.getElementById("problem").value;
    const timeLeft = document.getElementById("time").value;

    document.getElementById("output").innerHTML = "Thinking...";

    const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            classLevel,
            subject,
            problem,
            timeLeft
        })
    });

    const data = await response.json();
    document.getElementById("output").innerText = data.reply;
}
