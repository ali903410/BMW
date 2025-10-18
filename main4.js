        document.getElementById('carStatusForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const carId = parseInt(document.getElementById('carId').value);
        const resultDiv = document.getElementById('result');
        if (carId >= 1 && carId <= 5) {
            resultDiv.className = "alert alert-success mt-3";
            resultDiv.textContent = "The car was successfully repaired.";
        } else if (carId >= 6 && carId <= 10) {
            resultDiv.className = "alert alert-danger mt-3";
            resultDiv.textContent = "The car has not been repaired yet.";
        } else {
            resultDiv.className = "alert alert-warning mt-3";
            resultDiv.textContent = "The entered number is invalid. Please enter a number between 1 and 10.";
        }
        resultDiv.classList.remove('d-none');
    });