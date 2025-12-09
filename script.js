// Arrays for Generator //
// -- Amrita DeDoncker -- //
const adjectives = {
    cute: ["Fluffy", "Cuddly", "Teeny", "Tiny", "Sniffly", "Lovey", "Tootsie", "Merry","Fuzzy","Little"],
    classy: ["Monetique","Noire","Elegante","Coco","Lovely","Sassy","Velvet","Graceful","Fancy","Dapper"],
    funny: ["Goofy","Bubble","Wiggle","Tooty","Noodle","Jelly","Nibby","Peanut","Squishy","Ducky"]
};

const objects = ["Boots","Mittens","Whiskers","Paws","Muffin","Fuzz","Furball","Snuggles","Buttons","Biscuit"];

const honorifics = {
    female: ["Miss","Ms.","Mrs.","Lady","Duchess","Queen","Princess","Madam"],
    male: ["Mr.","Sir","Duke","King","Prince","Lord","Gentleman","Baron"],
    neutral: ["Mx.","Pal","Buddy","Comrade","Companion","Mate","Amigo","Furry"]
}

// Get Elements //
const lengthSelect = document.getElementById('length');
const styleSelect = document.getElementById('style');
const generateBtn = document.getElementById('generateBtn');
const result = document.getElementById('result');
const resultText = document.getElementById('resultText');

const honorBtns = document.querySelectorAll(".honorBtn");
const genderBtns = document.querySelectorAll(".genderBtn");
const clearBtn = document.getElementById('clearBtn');

let useHonorific = null;
let selectedGender = null;

// Event Listeners for Honorific and Gender Buttons //
honorBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        useHonorific = btn.dataset.choice === "yes";
        honorBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
   
        if (!useHonorific) {
            selectedGender = null;
            genderBtns.forEach(b => b.classList.remove('selected'));
        }
    });
});

// Gender Buttons //
genderBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        selectedGender = btn.dataset.gender;
        genderBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
    });
});

// Generate Name on Button Click //
generateBtn.addEventListener("click", () => {
    const nameLength = parseInt(lengthSelect.value);
    const style = styleSelect.value?.toLowerCase();
    
    // Alerts and Validations //
    if (!style || !adjectives[style]) {
        alert("Please select a style!");
        return;
    }
    if (!nameLength || nameLength < 1) {
        alert("Please select a name length!");
        return;
    }
    if (useHonorific === null) {
        alert("Please select whether to use an honorific!");
        return;
    }
    if (useHonorific && !selectedGender) {
        alert("Please select a gender!");
        return;
    }

    // Generate Name Parts //
    let nameParts = [];
    const adjList = adjectives[style] || [];

    // Handles Different Lengths //
    for (let i = 0; i < nameLength - 1; i++) {
        nameParts.push(adjList[Math.floor(Math.random() * adjList.length)]);
    }
    // Always add an object at the end
    nameParts.push(objects[Math.floor(Math.random() * objects.length)]);

    // Add Honorific if needed
    if (useHonorific) {
        // fallback to neutral just in case
        const list = honorifics[selectedGender] || honorifics.neutral;
        const honor = list[Math.floor(Math.random() * list.length)];
        nameParts.unshift(honor);
    }


    // Construct Final Name //
    resultText.textContent = nameParts.join(" ");

});
    clearBtn.addEventListener("click", () => {
        // Reset Dropdowns //
        lengthSelect.value = "";
        styleSelect.value = "";

        // Reset Buttons // 
        honorBtns.forEach(btn => btn.classList.remove('selected'));
        genderBtns.forEach(btn => btn.classList.remove('selected'));

        // Reset State //
        useHonorific = null;
        selectedGender = null;

        // Reset Name Generated //
        resultText.textContent = "Your Pet Name Will Appear Here!";
});






