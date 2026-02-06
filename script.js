const jobskills = {
    frontend : ["html", "css","javascript","reactjs"],
    backend : ["node","javascript","sql"],
    digital : ["seo","content","analytics"],
    analyst : ["python","sql","excel"]
};

function AnalyzeSkills(){

    const role = document.getElementById("role").value;
    const resultbox = document.getElementById("result");

    if (role === ""){
        alert("Please Select A Job Role");
        return;
    }

// input check box validation getting checkbox value which is selected and storing in empty array name is userskill[]

const selected = document.querySelectorAll("input[type='checkbox']:checked");
let userskill = [];

// using for loop to find which checkbox has been selected 

for(let i = 0; i < selected.length; i++){
    userskill.push(selected[i].value);
}

// if checkbox nothing has been selected means this will happens 

if(userskill.length === 0){
    alert("Please Select AT Least One Skill");
    return;
}

// matched the selected job role and skills storing in two arrays one is matched another one is missing

const required = jobskills[role];

let matched = [];

let missing = [];

for (let i = 0; i < required.length; i++){
    if(userskill.includes(required[i])){
        matched.push(required[i]);
    } else{
        missing.push(required[i])
    }
}

// calculating the percentage of selected checkbox length and require [i](job role skills) length

let percentage = Math.round((matched.length / required.length) * 100);

// declare the result in name of leve; and levelclass

let level = "";

let levelclass = "";

// grade validation for the percentage using if else conditions
if(percentage >= 75){
    level = "Ready"
    levelclass = "Good";
} else if(percentage >= 40){
    level = "Moderate";
    levelclass = "Medium";
} else {
    level = "Not Ready";
    levelclass = "Bad";
}

// displaying the result
resultbox.style.display = "block";

// output

resultbox.innerHTML = `
        <p><b>Skill Match:</b> ${percentage}%</p>
        <p><b>Status:</b> <span class="${levelclass}">${level}</span></p>
        <p><b>Missing Skills:</b> ${missing.length ? missing.join(", ") : "None 🎉"}</p>
        <p><b>Suggestion:</b> Focus on learning missing skills to improve job readiness.</p>
    `;


}