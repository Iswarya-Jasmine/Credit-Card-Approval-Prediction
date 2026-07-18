document
  .getElementById("predictionForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    // Button Loading State
    const btn = document.getElementById("submitBtn");
    const btnText = document.getElementById("btnText");
    const btnLoader = document.getElementById("btnLoader");

    btn.disabled = true;
    btnText.style.display = "none";
    btnLoader.style.display = "inline";

    // Hide Previous Result
    const resultBox = document.getElementById("resultBox");
    resultBox.style.display = "none";
    resultBox.className = "";

    try {

      // Collect Form Data
      const data = {
        gender: document.getElementById("gender").value,
        age: parseFloat(document.getElementById("age").value),
        debt: parseFloat(document.getElementById("debt").value),
        married: parseInt(document.getElementById("married").value),
        bank_customer: parseInt(document.getElementById("bank_customer").value),
        industry: document.getElementById("industry").value,
        years_employed: parseFloat(
          document.getElementById("years_employed").value
        ),
        prior_default: parseInt(
          document.getElementById("prior_default").value
        ),
        employed: parseInt(document.getElementById("employed").value),
        credit_score: parseFloat(
          document.getElementById("credit_score").value
        ),
        citizen: document.getElementById("citizen").value,
        income: parseFloat(document.getElementById("income").value),
      };

      console.log("Sending Data:", data);

      // Validation
      if (isNaN(data.age) || data.age < 18 || data.age > 100) {
        throw new Error("Age must be between 18 and 100.");
      }

      if (isNaN(data.income) || data.income < 0) {
        throw new Error("Income must be a positive number.");
      }

      if (isNaN(data.debt) || data.debt < 0) {
        throw new Error("Debt must be a positive number.");
      }

      if (isNaN(data.years_employed) || data.years_employed < 0) {
        throw new Error("Years Employed must be a positive number.");
      }

      if (isNaN(data.credit_score) || data.credit_score < 0) {
        throw new Error("Credit Score must be a positive number.");
      }

      // Send Request
      const response = await fetch("/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      console.log(result);

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong.");
      }

      // Result Elements
      const resultIcon = document.getElementById("resultIcon");
      const resultText = document.getElementById("resultText");
      const confidenceText = document.getElementById("confidenceText");

      // Success
      if (result.approved) {

        resultBox.classList.add("approved");

        resultIcon.innerText = "🎉";

        resultText.innerText = "Credit Card Approved";

        confidenceText.innerHTML = `
          <strong>Prediction Confidence:</strong>
          <b>${result.confidence}%</b>
          <br><br>
          Congratulations! 🎊 Based on the provided details,
          your application has a high chance of approval.
        `;

      }

      // Rejected
      else {

        resultBox.classList.add("rejected");

        resultIcon.innerText = "❌";

        resultText.innerText = "Credit Card Not Approved";

        confidenceText.innerHTML = `
          <strong>Prediction Confidence:</strong>
          <b>${result.confidence}%</b>
          <br><br>
          Your application may require additional verification
          or improved financial details.
        `;

      }

      resultBox.style.display = "block";

    }

    catch (error) {

      console.error(error);

      resultBox.classList.add("rejected");

      document.getElementById("resultIcon").innerText = "⚠️";

      document.getElementById("resultText").innerText =
        "Prediction Failed";

      document.getElementById("confidenceText").innerHTML = `
        ${error.message}
        <br><br>
        Please check the entered details and try again.
      `;

      resultBox.style.display = "block";

    }

    finally {

      btn.disabled = false;

      btnText.style.display = "inline";

      btnLoader.style.display = "none";

    }

  });