// src/services/recommendationService.js
function recommendArea(weatherCondition = "cerah") {
  const normalized = weatherCondition.toLowerCase();
  if (normalized.includes("hujan") || normalized.includes("mendung")) {
    return {
      areaPreference: "indoor",
      note: "Disarankan memilih area indoor karena cuaca kurang bersahabat."
    };
  }
  return {
    areaPreference: "outdoor",
    note: "Area outdoor maupun indoor nyaman digunakan pada cuaca cerah."
  };
}

module.exports = { recommendArea };