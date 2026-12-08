function getAnswer(question) {
  question = question.toLowerCase();

  if (question.includes("নাম")) {
    return "আমার নাম Seyam AI 🇧🇩";
  }

  if (question.includes("কেমন")) {
    return "আমি ভালো আছি! তুমি কেমন আছো?";
  }

  if (question.includes("তুমি কে")) {
    return "আমি Seyam AI, তোমার বাংলা সহকারী।";
  }

  if (question.includes("বাংলাদেশ")) {
    return "বাংলাদেশ আমাদের প্রিয় মাতৃভূমি। 🇧🇩";
  }

  return "তোমার প্রশ্নটি বুঝতে চেষ্টা করছি। আরও সহজ করে জিজ্ঞেস করো!";
}

console.log("Seyam AI চালু!");
