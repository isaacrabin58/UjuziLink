const portfolioForm = document.getElementById("portfolio-form");
const portfolioList = document.getElementById("portfolio-list");
const portfolioMessage = document.getElementById("portfolio-message");

const editPortfolioForm = document.getElementById("edit-portfolio-form");

let portfolioItems = [];
let currentEditingIndex = null;


// 1. ADD PORTFOLIO ITEM

portfolioForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("project-title").value;
    const description = document.getElementById("project-description").value;
    const type = document.getElementById("project-type").value;
    const mediaType = document.getElementById("media-type").value;
    const file = document.getElementById("portfolio-file").files[0];
    const link = document.getElementById("project-link").value;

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


// 2. DISPLAY PORTFOLIO ITEMS

function displayPortfolio() {

    portfolioList.innerHTML = "";

    if (portfolioItems.length === 0) {
        portfolioList.textContent = "No portfolio items added yet.";
        return;
    }

    portfolioItems.forEach(function(item, index) {

        const card = document.createElement("div");
        card.className = "portfolio-item";

        const title = document.createElement("h4");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        const type = document.createElement("p");
        type.textContent = "Type: " + item.type;

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(type);


        // DISPLAY IMAGE

        if (item.mediaUrl && item.mediaType === "image") {

            const image = document.createElement("img");

            image.src = item.mediaUrl;
            image.className = "portfolio-media";
            image.alt = item.title;

            card.appendChild(image);
        }


        // DISPLAY VIDEO

        if (item.mediaUrl && item.mediaType === "video") {

            const video = document.createElement("video");

            video.src = item.mediaUrl;
            video.className = "portfolio-media";
            video.controls = true;

            card.appendChild(video);
        }


        // PROJECT LINK

        if (item.link) {

            const projectLink = document.createElement("a");

            projectLink.href = item.link;
            projectLink.textContent = "View Project";
            projectLink.target = "_blank";
            projectLink.rel = "noopener noreferrer";

            card.appendChild(projectLink);
        }


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editPortfolio(index);
        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deletePortfolio(index);
        });

        card.appendChild(editButton);
        card.appendChild(deleteButton);

        portfolioList.appendChild(card);

    });

}


// 3. OPEN EDIT FORM

function editPortfolio(index) {

    const item = portfolioItems[index];

    currentEditingIndex = index;

    document.getElementById("edit-title").value = item.title;

    document.getElementById("edit-description").value = item.description;

    document.getElementById("edit-type").value = item.type;

    document.getElementById("edit-link").value = item.link;

    editPortfolioForm.reset();

    // Restore the existing project details after resetting
    document.getElementById("edit-title").value = item.title;
    document.getElementById("edit-description").value = item.description;
    document.getElementById("edit-type").value = item.type;
    document.getElementById("edit-link").value = item.link;

    editPortfolioForm.style.display = "block";

    editPortfolioForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// 4. SAVE EDITED PORTFOLIO ITEM

editPortfolioForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (currentEditingIndex === null) return;

    const item = portfolioItems[currentEditingIndex];

    const newFile = document.getElementById("edit-portfolio-file").files[0];

    const newMediaType = document.getElementById("edit-media-type").value;


    // VALIDATE REPLACEMENT MEDIA

    if (newFile) {

        if (!newMediaType) {
            alert("Please select the replacement media type.");
            return;
        }

        if (newMediaType === "image" && !newFile.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }

        if (newMediaType === "video" && !newFile.type.startsWith("video/")) {
            alert("Please select a video file.");
            return;
        }

    }


    // UPDATE PROJECT DETAILS

    item.title = document.getElementById("edit-title").value;

    item.description = document.getElementById("edit-description").value;

    item.type = document.getElementById("edit-type").value;

    item.link = document.getElementById("edit-link").value;


    // REPLACE MEDIA IF NEW FILE IS SELECTED

    if (newFile) {

        if (item.mediaUrl) {
            URL.revokeObjectURL(item.mediaUrl);
        }

        item.mediaUrl = URL.createObjectURL(newFile);

        item.mediaType = newMediaType;

    }


    displayPortfolio();

    editPortfolioForm.reset();

    editPortfolioForm.style.display = "none";

    currentEditingIndex = null;

    portfolioMessage.textContent = "Portfolio item updated successfully.";

});


// 5. CANCEL EDITING

function cancelPortfolioEdit() {

    editPortfolioForm.reset();

    editPortfolioForm.style.display = "none";

    currentEditingIndex = null;

}


// 6. DELETE PORTFOLIO ITEM

function deletePortfolio(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this portfolio item?"
    );

    if (!confirmDelete) return;

    const item = portfolioItems[index];

    if (item.mediaUrl) {
        URL.revokeObjectURL(item.mediaUrl);
    }

    portfolioItems.splice(index, 1);

    displayPortfolio();

    portfolioMessage.textContent = "Portfolio item deleted successfully.";

}
