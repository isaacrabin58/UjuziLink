// ==========================================
// PART 1: JAVASCRIPT LEARNING EXERCISES
// ==========================================

// 1. Objects
const professional = {
    name: "rabin",
    profession: "biotechnology",
    location: "Nairobi",
    skills: ["Crop protection", "Python", "soil science"],
    available: true,
    experience: 3
};

console.log(professional.name);

professional.location = "Nakuru";
professional.skills.push("JavaScript");

console.log(professional);


// 2. Functions
function calculateProfileScore(skills, experience, qualifications) {
    return (skills * 5) + (experience * 10) + (qualifications * 15);
}

let score = calculateProfileScore(4, 3, 2);

console.log(score);


// 3. Conditional statements
let experience = 3;
let hasPython = false;
let hasJavaScript = true;
let available = true;

if (experience >= 2 && available && (hasPython || hasJavaScript)) {
    console.log("Qualified");
} else {
    console.log("Not qualified");
}


// ==========================================
// PART 2: UJUZILINK PROFESSIONAL DATA
// ==========================================

const ujuziProfessionals = [
    {
    name: "Rabin",
    photo: "images/default-profile.png",
    profession: "Agricultural Biotechnologist",
    location: "Nairobi",
    skills: ["Crop Protection", "Python", "Soil Science"],
    experience: 3,
    qualifications: "BSc Agriculture and Biotechnology",
    available: true,
portfolio: [
    {
        title: "Farm Profit Calculator",
        description: "A Python application for calculating farm profitability.",
        type: "Project",
        link: "https://github.com/isaacrabin58",
        mediaType: "image",
        mediaUrl: ""
    }]
},
  {
    name: "James",
    photo: "images/default-profile.png",
    profession: "Software Developer",
    location: "Nakuru",
    skills: ["JavaScript", "Python", "Web Development"],
    experience: 4,
    qualifications: "Diploma in Software Development",
    available: true,
portfolio: []
},
   {
    name: "Mary",
    photo: "images/default-profile.png",
    profession: "Electrical Technician",
    location: "Kisumu",
    skills: ["Electrical Installation", "Maintenance"],
    experience: 5,
    qualifications: "Diploma in Electrical Engineering",
    available: false,
portfolio: []
}
];


// ==========================================
// PART 3: DISPLAY PROFESSIONALS
// ==========================================

function displayProfessionals(professionals) {

    const container = document.getElementById("professional-list");

    container.innerHTML = "";

    if (professionals.length === 0) {
        container.innerHTML = "<p>No professionals found. Try another search.</p>";
        return;
    }

    for (let professional of professionals) {

        container.innerHTML += `
            <div class="professional-card">
                <h3>${professional.name}</h3>
                <p>${professional.profession}</p>
                <p>Location: ${professional.location}</p>
                <p>Experience: ${professional.experience} years</p>
                <p>Skills: ${professional.skills.join(", ")}</p>
                
                <button onclick="viewProfile('${professional.name}')">
    View Profile
</button>
            </div>
        `;
    }
}

function viewProfile(name) {

    const professional = ujuziProfessionals.find(function(person) {
        return person.name === name;
    });

    const details = document.getElementById("professional-details");

    if (!professional) {
        details.innerHTML = "<p>Professional not found.</p>";
        return;
    }

    details.innerHTML = `

        <div class="profile-details-card">
        
<div class="profile-header">

    <div class="profile-identity">

        <img
            src="${professional.photo || 'images/default-profile.png'}"
            alt="${professional.name}"
            class="profile-photo"
        >

        <div>
            <h2>${professional.name}</h2>
            <h3>${professional.profession}</h3>
            <p>${professional.location}</p>
        </div>

    </div>
            

                <span class="availability-badge ${professional.available ? 'available' : 'unavailable'}">
                    ${professional.available ? "Available" : "Not Available"}
                </span>

            </div>

            <div class="profile-information">

                <div class="profile-info-item">
                    <h4>Experience</h4>
                    <p>${professional.experience} years</p>
                </div>

                <div class="profile-info-item">
                    <h4>Qualifications</h4>
                    <p>${professional.qualifications}</p>
                </div>

            </div>

            <div class="profile-skills">

                <h3>Professional Skills</h3>

                <div class="skill-tags">

                    ${professional.skills.map(function(skill) {
                        return `<span class="skill-tag">${skill}</span>`;
                    }).join("")}

                </div>

            </div>

            <div class="profile-portfolio">

                <h3>Portfolio & Demonstrated Work</h3>

                ${
                    professional.portfolio.length > 0
                    ? professional.portfolio.map(function(item) {

                        return `

                            <div class="portfolio-item">

                               <h4>${item.title}</h4>

<p>${item.description}</p>

<p><strong>Type:</strong> ${item.type}</p>

${
    item.mediaUrl
    ? item.mediaType === "image"
        ? `<img src="${item.mediaUrl}" class="portfolio-media" alt="${item.title}">`
        : item.mediaType === "video"
            ? `<video src="${item.mediaUrl}" class="portfolio-media" controls></video>`
            : ""
    : ""
} 

                                <a href="${item.link}" target="_blank" rel="noopener noreferrer">
                                    View Project →
                                </a>

                            </div>

                        `;

                    }).join("")
                    : "<p>No portfolio available yet.</p>"
                }

            </div>

            <button onclick="document.getElementById('professional-details').innerHTML = ''">
                Close Profile
            </button>

        </div>

    `;
}


// ==========================================
// PART 4: SEARCH AND SKILL FILTERING
// ==========================================

function searchProfessionals() {

    const searchInput = document.getElementById("professional-search").value.toLowerCase();

    const selectedSkill = document.getElementById("skill-filter").value;

    const results = ujuziProfessionals.filter(function(professional) {

        return (
            (
                professional.name.toLowerCase().includes(searchInput) ||
                professional.profession.toLowerCase().includes(searchInput) ||
                professional.skills.join(" ").toLowerCase().includes(searchInput)
            ) &&
            (
                selectedSkill === "" ||
                professional.skills.includes(selectedSkill)
            )
        );

    });

    displayProfessionals(results);
}


// ==========================================
// PART 5: INITIAL DISPLAY
// ==========================================

displayProfessionals(ujuziProfessionals);


// ==========================================
// PART 6: EVENT LISTENERS
// ==========================================

document.getElementById("professional-search")
    .addEventListener("input", searchProfessionals);

document.getElementById("skill-filter")
    .addEventListener("change", searchProfessionals);
