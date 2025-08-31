let selectedVoice = null;
let speechRate = 1.0; // default rate
let speechEnabled = true; // toggle ON/OFF

// --- Set speech rate ---
function setSpeechRate(rate) {
    console.log("Setting speech rate to:", rate);
    speechRate = rate;
}

// --- Update rate slider (settings page) ---
function updateRate(val) {
    setSpeechRate(parseFloat(val));
    const rateVal = document.getElementById("rateValue");
    if (rateVal) {
        rateVal.innerText = val + "x";
    }
}

// --- Load male/female voices ---
function populateVoices() {
    const voices = window.speechSynthesis.getVoices();
    const maleVoice = voices.find(v => v.voiceURI === "Google UK English Male");
    const femaleVoice = voices.find(v => v.voiceURI === "Google UK English Female");

    const savedVoice = localStorage.getItem("speechVoice");

    if (savedVoice === "male" && maleVoice) {
        selectedVoice = maleVoice;
    } else if (savedVoice === "female" && femaleVoice) {
        selectedVoice = femaleVoice;
    } else {
        selectedVoice = femaleVoice || maleVoice || voices[0];
    }

    if (typeof highlightActiveVoice === "function") {
        highlightActiveVoice(savedVoice || (femaleVoice ? "female" : "male"));
    }
}

// --- Highlight active button (settings page only) ---
function highlightActiveVoice(choice) {
    const maleBtn = document.getElementById("maleVoiceBtn");
    const femaleBtn = document.getElementById("femaleVoiceBtn");

    if (maleBtn && femaleBtn) {
        maleBtn.style.background = choice === "male" ? "#4caf50" : "";
        femaleBtn.style.background = choice === "female" ? "#4caf50" : "";
    }
}

// --- Speak function ---
function speak(text) {
    if (!speechEnabled) return;
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = speechRate;
        utterance.volume = 1;
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        window.speechSynthesis.speak(utterance);
    }
}

// --- Events ---
document.addEventListener("DOMContentLoaded", function () {
    populateVoices();
    window.speechSynthesis.onvoiceschanged = populateVoices;

    // --- Settings Page Controls ---
    const testBtn = document.getElementById("test-speech-btn");
    const saveBtn = document.getElementById("save-rate-btn");
    const slider = document.getElementById("speech_rate");
    const maleBtn = document.getElementById("maleVoiceBtn");
    const femaleBtn = document.getElementById("femaleVoiceBtn");

    if (testBtn) {
        testBtn.addEventListener("click", function () {
            speak("this is the test voice you selected!");
        });
    }

    if (saveBtn && slider) {
        saveBtn.addEventListener("click", function () {
            const rate = slider.value;
            localStorage.setItem("speechRate", rate);
            alert("✅ Speech rate saved: " + rate + "x");
        });

        const savedRate = localStorage.getItem("speechRate");
        if (savedRate) {
            slider.value = savedRate;
            updateRate(savedRate);
        }
    }

    if (maleBtn) {
        maleBtn.addEventListener("click", function () {
            const voices = window.speechSynthesis.getVoices();
            const maleVoice = voices.find(v => v.voiceURI === "Google UK English Male");
            if (maleVoice) {
                selectedVoice = maleVoice;
                localStorage.setItem("speechVoice", "male");
                highlightActiveVoice("male");
            }
        });
    }

    if (femaleBtn) {
        femaleBtn.addEventListener("click", function () {
            const voices = window.speechSynthesis.getVoices();
            const femaleVoice = voices.find(v => v.voiceURI === "Google UK English Female");
            if (femaleVoice) {
                selectedVoice = femaleVoice;
                localStorage.setItem("speechVoice", "female");
                highlightActiveVoice("female");
            }
        });
    }

    // --- Load saved rate globally ---
    const savedRateGlobal = localStorage.getItem("speechRate");
    if (savedRateGlobal) {
        setSpeechRate(parseFloat(savedRateGlobal));
    }
});
