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
