const portfolioForm = document.getElementById("portfolio-form");

const portfolioList = document.getElementById("portfolio-list");

const portfolioMessage = document.getElementById("portfolio-message");

let portfolioItems = [];

portfolioForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("project-title").value;

    const description = document.getElementById("project-description").value;

    const type = document.getElementById("project-type").value;

    const mediaType = document.getElementById("media-type").value;

    const fileInput = document.getElementById("portfolio-file");

    const link = document.getElementById("project-link").value;

    const file = fileInput.files[0];

    if (file && mediaType === "image" && !file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    if (file && mediaType === "video" && !file.type.startsWith("video/")) {
        alert("Please select a video file.");
        return;
    }

    const mediaUrl = file ? URL.createObjectURL(file) : "";

    const portfolioItem = {
        title: title,
        description: description,
        type: type,
        mediaType: mediaType,
        mediaUrl: mediaUrl,
        link: link
    };

    portfolioItems.push(portfolioItem);

    displayPortfolio();

    portfolioForm.reset();

    portfolioMessage.textContent = "Portfolio item added successfully.";

});


function displayPortfolio() {

    portfolioList.innerHTML = "";

    portfolioItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "portfolio-item";

        card.innerHTML = `
            <h4>${item.title}</h4>
            <p>${item.description}</p>
            <p><strong>Type:</strong> ${item.type}</p>

            ${
                item.mediaUrl && item.mediaType === "image"
                ? `<img src="${item.mediaUrl}" class="portfolio-media">`
                : item.mediaUrl && item.mediaType === "video"
                    ? `<video src="${item.mediaUrl}" class="portfolio-media" controls></video>`
                    : ""
            }

            ${
                item.link
                ? `<p><a href="${item.link}" target="_blank" rel="noopener noreferrer">View Project</a></p>`
                : ""
            }
        `;

        portfolioList.appendChild(card);

    });

}
