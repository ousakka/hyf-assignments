generateBtn.addEventListener("click", async () => {
  let url = urlInput.value;

  if (!url.startsWith("http")) {
    url = "https://" + url;
  }

  const apiKey = "b07bd474e9msh994d42b788be997p16d18ejsn7faa17ad7e79";

  try {
    const response = await fetch(
      `https://website-screenshot6.p.rapidapi.com/screenshot?url=${encodeURIComponent(url)}&width=1920&height=1080`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "website-screenshot6.p.rapidapi.com"
        }
      }
    );

    const data = await response.json();

    console.log("API response:", data);

    const imageUrl = data.screenshotUrl;

    if (!imageUrl) {
      alert("Failed to generate screenshot");
      return;
    }

    currentScreenshot = {
      url,
      imageUrl
    };

    preview.innerHTML = `<img src="${imageUrl}" />`;

  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
});

class Screenshot {
  constructor(url, imageUrl, id = null) {
    this.url = url;
    this.imageUrl = imageUrl;
    this.id = id;
  }

  render() {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${this.imageUrl}" />
      <p>${this.url}</p>
    `;

    return div;
  }
}