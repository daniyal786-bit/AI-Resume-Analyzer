const API_URL = "http://127.0.0.1:8000/analyze";

const fileInput = document.getElementById("resumeFile");
const selectedFile = document.getElementById("selectedFile");
const loading = document.getElementById("loading");
const dashboard = document.getElementById("dashboard");
const analysis = document.getElementById("analysis");
const scoreCircle = document.querySelector(".circle");


// ===========================
// Show selected filename
// ===========================

fileInput.addEventListener("change", () => {

    if(fileInput.files.length>0){

        selectedFile.innerHTML =
        "📄 " + fileInput.files[0].name;

    }
    else{

        selectedFile.innerHTML =
        "No Resume Selected";

    }

});


// ===========================
// Animate ATS Score
// ===========================

function animateScore(target){

    let score = 0;

    scoreCircle.innerHTML="0%";

    const timer = setInterval(()=>{

        score++;

        scoreCircle.innerHTML=score+"%";

        if(score>=target){

            clearInterval(timer);

        }

    },20);

}


// ===========================
// Upload Resume
// ===========================

async function uploadResume(){

    if(fileInput.files.length===0){

        alert("Please select a PDF Resume.");

        return;

    }

    loading.classList.remove("hidden");

    dashboard.classList.add("hidden");

    const formData = new FormData();

    formData.append("file",fileInput.files[0]);

    try{

        const response = await fetch(API_URL,{

            method:"POST",

            body:formData

        });

        const data = await response.json();

        loading.classList.add("hidden");

        dashboard.classList.remove("hidden");

        animateScore(92);

        document.getElementById("analysisCards").innerHTML =
formatAnalysis(data.analysis);

    }

    catch(error){

        loading.classList.add("hidden");

        alert("Cannot connect to FastAPI backend.");

        console.error(error);

    }

}


// ===========================
// Beautify AI Response
// ===========================

function formatAnalysis(text){

const sections = [

"ATS Score",

"Skills",

"Suggestions",

"Summary",

"Interview Questions"

];

let html='<div class="analysis-grid">';

sections.forEach((section,index)=>{

const start=text.indexOf(section);

if(start===-1) return;

let end=text.length;

for(let i=index+1;i<sections.length;i++){

const next=text.indexOf(sections[i]);

if(next!=-1){

end=next;

break;

}

}

const content=text.substring(start+section.length+1,end);

let icon="📄";

if(section==="ATS Score") icon="🎯";
if(section==="Skills") icon="💻";
if(section==="Suggestions") icon="💡";
if(section==="Summary") icon="📝";
if(section==="Interview Questions") icon="🎤";

html+=`

<div class="result-box">

<h3>${icon} ${section}</h3>

<p>${content}</p>

</div>

`;

});

html+="</div>";

return html;

}


// ===========================
// Download Report
// ===========================

document.querySelector(".primary-btn").addEventListener("click",()=>{

    const blob = new Blob([analysis.innerText],{

        type:"text/plain"

    });

    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);

    a.download = "AI_Resume_Report.txt";

    a.click();

});