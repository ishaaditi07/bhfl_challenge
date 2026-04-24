async function submitData() {
    const input = document.getElementById("input").value;

    try {
        const json = JSON.parse(input);

        const res = await fetch("/bfhl", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(json)
        });

        const data = await res.json();

        document.getElementById("output").textContent =
            JSON.stringify(data, null, 2);

    } catch (err) {
        document.getElementById("output").textContent =
            "Invalid input or server error";
    }
}