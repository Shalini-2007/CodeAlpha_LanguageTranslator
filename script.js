
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const loading = document.getElementById("loading");
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const translateBtn = document.getElementById("translateBtn"); 
const clearBtn = document.getElementById("clearBtn");


async function translateText() {
    const text = inputText.value.trim();

    if (!text) {
        alert("Please enter some text.");
        return;
    }

    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    if (!source || !target) {
        alert("Please select both source and target languages.");
        return;
    }

    loading.style.display = "block";
    outputText.value = "";

    try {
        const langPair = `${source}|${target}`;
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        console.log("API response:", data); 

        if (data.responseStatus !== 200 || !data.responseData?.translatedText) {
            throw new Error(data.responseDetails || "Translation failed (bad response).");
        }

        outputText.value = data.responseData.translatedText;

    } catch (error) {
        console.error("Translation error:", error);
        alert(`Translation failed: ${error.message}`);
    } finally {
        loading.style.display = "none";
    }
}

if (translateBtn) {
    translateBtn.addEventListener("click", translateText);
}
// Clear button
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        inputText.value = "";
        outputText.value = "";

        // Optional: Reset languages to default
        sourceLanguage.value = "en";
        targetLanguage.value = "ta";

        // Hide loading if visible
        loading.style.display = "none";

        // Put the cursor back in the input box
        inputText.focus();
    });
}