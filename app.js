const API_URL = "https://seyam-ai-server.seyamtawchir4.workers.dev/api/chat";

async function getAnswer(question) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI সার্ভারে সমস্যা");
    }

    return data.reply || "উত্তর পাওয়া যায়নি।";

  } catch (error) {
    console.error("Seyam AI Error:", error);
    return "দুঃখিত! AI সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।";
  }
}

console.log("Seyam AI চালু!");
