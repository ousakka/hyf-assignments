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
          "X-RapidAPI-Host": "website-screenshot6.p.rapidapi.com",
        },
      },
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
      imageUrl,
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

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", async () => {
      console.log("Deleting ID:", this.id);

      if (!this.id) {
        alert("No ID found for this screenshot");
        return;
      }

      try {
        const response = await fetch(
          `https://crudcrud.com/api/6b666c2b8e8844b9abed7b44cdc4e178/screenshots/${this.id}`,
          {
            method: "DELETE"
          }
        );

        if (!response.ok) {
          throw new Error("Delete failed");
        }

        div.remove();

      } catch (error) {
        console.error(error);
        alert("Failed to delete screenshot");
      }
    });

    div.innerHTML = `
      <img src="${this.imageUrl}" />
      <p>${this.url}</p>
    `;

    div.appendChild(deleteBtn);

    return div;
  }
}
const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", async () => {
  if (!currentScreenshot) {
    alert("No screenshot to save");
    return;
  }

  try {
    const response = await fetch(
      "https://crudcrud.com/api/6b666c2b8e8844b9abed7b44cdc4e178/screenshots",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(currentScreenshot),
      },
    );

    const saved = await response.json();
    console.log("Saved:", saved);

    alert("Screenshot saved!");
  } catch (error) {
    console.error(error);
    alert("Failed to save screenshot");
  }
});

const savedList = document.getElementById("savedList");

async function loadScreenshots() {
  try {
    const response = await fetch(
      "https://crudcrud.com/api/6b666c2b8e8844b9abed7b44cdc4e178/screenshots"
    );

    const data = await response.json();

    savedList.innerHTML = "";

    data.forEach(item => {
      const screenshot = new Screenshot(
        item.url,
        item.imageUrl,
        item._id
      );

      const element = screenshot.render();
      savedList.appendChild(element);
    });

  } catch (error) {
    console.error(error);
    alert("Failed to load saved screenshots");
  }
}

window.addEventListener("load", loadScreenshots);
