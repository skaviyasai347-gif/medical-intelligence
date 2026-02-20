async function analyzeMedicines() {

    const input = document.getElementById("medicineInput").value;
    const medicines = input.split(",").map(m => m.trim());

    const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ medicines })
    });

    const data = await response.json();

    displayResults(data);
}

function displayResults(data) {

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (data.message) {
        resultsDiv.innerHTML = `<p>${data.message}</p>`;
        return;
    }

    data.individualAnalysis.forEach(med => {
        resultsDiv.innerHTML += `
            <div class="card">
                <h3>${med.name}</h3>
                <p><strong>Class:</strong> ${med.drugClass}</p>
                <p><strong>Mechanism:</strong> ${med.mechanism}</p>
                <p><strong>Used For:</strong> ${med.usedFor.join(", ")}</p>
                <p><strong>Contribution:</strong> ${med.therapeuticContribution}</p>
            </div>
        `;
    });

    resultsDiv.innerHTML += `
        <div class="card">
            <h3>Combined Explanation</h3>
            <p>${data.combinedExplanation}</p>
        </div>
    `;

    if (data.warnings.length > 0) {
        resultsDiv.innerHTML += `
            <div class="card" style="border:2px solid red;">
                <h3>Warnings</h3>
                <p>${data.warnings.join("<br>")}</p>
            </div>
        `;
    }
}
