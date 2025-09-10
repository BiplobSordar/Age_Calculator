function calculateAge() {
    const fromDate = document.getElementById("from").value

    let toDate = document.getElementById("to").value



    if (!fromDate) {
        alert("Please select From Date!");
        return;
    }


    const start = new Date(fromDate);

    const end = toDate ? new Date(toDate) : new Date();

    if (start > end) {
        alert("From date cannot be later than To date!")
        return;
    }

    // ---- Total different ----



    const diffMs = end - start;


    const totalSeconds = Math.floor(diffMs / 1000)


    const totalMinutes = Math.floor(totalSeconds / 60)

    const totalHours = Math.floor(totalMinutes / 60)

    const totalDays = Math.floor(totalHours / 24)

    const totalMonths = Math.floor(totalDays / 30.44)


    const totalYears = Math.floor(totalDays / 365.25)

    // ---- Exact Different From start to end ----
    let years = end.getFullYear() - start.getFullYear()

    let months = end.getMonth() - start.getMonth()

    let days = end.getDate() - start.getDate()

    let hours = end.getHours() - start.getHours()

    let minutes = end.getMinutes() - start.getMinutes()

    let seconds = end.getSeconds() - start.getSeconds()

    // Adjust negative values
    if (seconds < 0) { seconds += 60; minutes-- }

    if (minutes < 0) { minutes += 60; hours-- }

    if (hours < 0) { hours += 24; days-- }

    if (days < 0) {
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0)

        days += prevMonth.getDate()


        months--
    }


    if (months < 0) { months += 12; years-- }




    // Show results
    document.getElementById("exact").textContent =
        `${years} years, ${months} months, ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`

    document.getElementById("totalYears").textContent = totalYears

    document.getElementById("totalMonths").textContent = totalMonths

    document.getElementById("totalDays").textContent = totalDays

    document.getElementById("totalHours").textContent = totalHours

    document.getElementById("totalMinutes").textContent = totalMinutes

    document.getElementById("totalSeconds").textContent = totalSeconds

    document.getElementById("result").classList.remove("hidden")
}

// Clear form and results
function clearForm() {
    document.getElementById("from").value = "";
    document.getElementById("to").value = "";
    document.getElementById("result").classList.add("hidden");
}
