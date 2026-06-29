document.getElementById("submitBtn").addEventListener("click", async () => {
  const resultDiv = document.getElementById("result");
  try {
    const field1 = document.getElementById("field1").value;
    const field2 = document.getElementById("field2").value;

    if (window.__TAURI__ && window.__TAURI__.core) {
      const { invoke } = window.__TAURI__.core;
      const result = await invoke("process_data", { field1, field2 });
      resultDiv.textContent = result;
    } else {
      resultDiv.textContent = `Field 1: ${field1} | Field 2: ${field2}`;
    }
  } catch (err) {
    resultDiv.textContent = "ОШИБКА: " + err;
  }
});
