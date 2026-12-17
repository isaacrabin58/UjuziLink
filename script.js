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



function calculateProfileScore(skills, experience, qualifications) {
    return (skills * 5) + (experience * 10) + (qualifications * 15);
}

let score = calculateProfileScore(4, 3, 2);

console.log(score);


let experience = 3;
let hasPython = false;
let hasJavaScript = true;
let available = true;

if (experience >= 2 && available && (hasPython || hasJavaScript)) {
    console.log("Qualified");
} else {
    console.log("Not qualified");
}


const ujuziProfessionals = [
    {
        name: "Rabin",
        profession: "Agricultural Biotechnologist",
        location: "Nairobi",
        skills: ["Crop Protection", "Python", "Soil Science"],
        experience: 3
    },
    {
        name: "James",
        profession: "Software Developer",
        location: "Nakuru",
        skills: ["JavaScript", "Python", "Web Development"],
        experience: 4
    },
    {
        name: "Mary",
        profession: "Electrical Technician",
        location: "Kisumu",
        skills: ["Electrical Installation", "Maintenance"],
        experience: 5
    }
];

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
            </div>
        `;
    }
}


// Search function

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



function calculateProfileScore(skills, experience, qualifications) {
    return (skills * 5) + (experience * 10) + (qualifications * 15);
}

let score = calculateProfileScore(4, 3, 2);

console.log(score);


let experience = 3;
let hasPython = false;
let hasJavaScript = true;
let available = true;

if (experience >= 2 && available && (hasPython || hasJavaScript)) {
    console.log("Qualified");
} else {
    console.log("Not qualified");
}



// 1. Your JavaScript learning exercises
// Keep these ONCE.

// 2. UjuziLink professional data
const ujuziProfessionals = [
    {
        name: "Rabin",
        profession: "Agricultural Biotechnologist",
        location: "Nairobi",
        skills: ["Crop Protection", "Python", "Soil Science"],
        experience: 3
    },
    {
        name: "James",
        profession: "Software Developer",
        location: "Nakuru",
        skills: ["JavaScript", "Python", "Web Development"],
        experience: 4
    },
    {
        name: "Mary",
        profession: "Electrical Technician",
        location: "Kisumu",
        skills: ["Electrical Installation", "Maintenance"],
        experience: 5
    }
];

// 3. Display professionals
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
            </div>
        `;
    }
}

// 4. Search and skill filtering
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

// 5. Initial display
displayProfessionals(ujuziProfessionals);

// 6. Event listeners
document.getElementById("professional-search").addEventListener("input", searchProfessionals);

document.getElementById("skill-filter").addEventListener("change", searchProfessionals);