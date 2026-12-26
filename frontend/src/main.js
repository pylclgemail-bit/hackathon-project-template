const button = document.querySelector("#health-check");
const result = document.querySelector("#result");

button.addEventListener("click", async () => {
  result.textContent = "Checking…";
  try {
    const response = await fetch("http://127.0.0.1:8000/api/v1/health");
    if (!response.ok) throw new Error("API returned an error");
    const data = await response.json();
    result.textContent = `API status: ${data.status}`;
  } catch {
    result.textContent = "Could not reach the API. Start the backend and check its URL.";
  }
});
