const GROQ_KEY = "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";

document.getElementById('analyzeBtn').addEventListener('click', async () => {
  const resultDiv = document.getElementById('result');
  resultDiv.innerText = "⏳ Analyzing reviews...";

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => window.getSelection().toString()
    });

    const text = results[0].result;

    if (!text || text.trim().length < 5) {
      resultDiv.innerText = "❌ Please highlight the reviews on the page first!";
      return;
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: "Analyze these accommodation reviews and give me a summary of Pros and Cons: " + text }
        ]
      })
    });

    const data = await response.json();

    if (data.error) {
      resultDiv.innerText = "⚠️ API Error: " + data.error.message;
    } else {
      resultDiv.innerText = data.choices[0].message.content;
    }

  } catch (error) {
    resultDiv.innerText = "⚠️ Error: Make sure you have refreshed the page after installing!";
  }
});