const urlInput = document.getElementById("urlInput");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", () => {
  const url = urlInput.value;
  console.log("URL:", url);
});