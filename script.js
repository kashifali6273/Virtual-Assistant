let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector(".gif");
function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let hours = day.getHours();
    if (hours >= 0 && hours < 12)
        speak("Good Morning sir");
    else if (hours >= 12 && hours < 16)
        speak("Good Afternoon sir");
    else {
        speak("Good evening Sir");
    }
}

// Optional: Wish on page load
window.addEventListener('load', () => {
   // wishMe();
});

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.onresult = (event) => {
    console.log(event);
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript.toLowerCase();
    content.innerText = transcript;

    // ✅ Call your response logic
    takecommand(transcript);
};

recognition.onerror = (event) => {
    console.error("Speech recognition error:", event.error);
};

btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display="none";
     voice.style.display = "block";
    setTimeout(() => {
        gif.classList.add("show");
    }, 10);

  
});

function takecommand(message) {
     btn.style.display="flex";
     voice.style.display="none"
    message = message.toLowerCase(); // Case-insensitive handling

    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello Sir, how can I help you?");
    } else if (message.includes("who are you")) {
        speak("I am Siphra, your virtual assistant.");
    } 
    
     else if (message.includes("date")) {
        let date = new Date().toLocaleDateString();
        speak("Today's date is " + date);
    }

    // Websites
    else if (message.includes("open youtube")) {
        speak("Opening YouTube now.");
        window.open("https://www.youtube.com", "_blank");
    } else if (message.includes("open facebook")) {
        speak("Opening Facebook now.");
        window.open("https://www.facebook.com", "_blank");
    } else if (message.includes("open instagram")) {
        speak("Opening Instagram now.");
        window.open("https://www.instagram.com", "_blank");
    } else if (message.includes("open tiktok")) {
        speak("Opening TikTok now.");
        window.open("https://www.tiktok.com", "_blank");
    } else if (message.includes("open google")) {
        speak("Opening Google now.");
        window.open("https://www.google.com", "_blank");
    } else if (message.includes("open twitter") || message.includes("open x")) {
        speak("Opening Twitter now.");
        window.open("https://www.twitter.com", "_blank");
    } else if (message.includes("open linkedin")) {
        speak("Opening LinkedIn now.");
        window.open("https://www.linkedin.com", "_blank");
    } else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp Web.");
        window.open("https://web.whatsapp.com", "_blank");
    } else if (message.includes("open gmail")) {
        speak("Opening Gmail.");
        window.open("https://mail.google.com", "_blank");
    } else if (message.includes("open github")) {
        speak("Opening GitHub.");
        window.open("https://github.com", "_blank");
    } else if (message.includes("open pinterest")) {
        speak("Opening Pinterest.");
        window.open("https://www.pinterest.com", "_blank");
    } else if (message.includes("open reddit")) {
        speak("Opening Reddit.");
        window.open("https://www.reddit.com", "_blank");
    } else if (message.includes("open amazon")) {
        speak("Opening Amazon.");
        window.open("https://www.amazon.com", "_blank");
    } else if (message.includes("open netflix")) {
        speak("Opening Netflix.");
        window.open("https://www.netflix.com", "_blank");
    } else if (message.includes("open spotify")) {
        speak("Opening Spotify.");
        window.open("https://open.spotify.com", "_blank");
    }
    else if (message.includes("open calculator")) {
        speak("Opening  Calculator.");
        window.open("calculator://");
    }
    else if (message.includes("open whatsapp")) {
        speak("Opening  Whatsapp.");
        window.open("whatsapp://");
    }

    else if (message.includes("time")) {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();

    let period = "AM";
    if (hours >= 12) {
        period = "PM";
        if (hours > 12) hours -= 12;
    } else if (hours === 0) {
        hours = 12;
    }

    let timeString = `It's ${hours} ${minutes < 10 ? 'oh' + minutes : minutes} ${period}`;
    speak(timeString);
}


     else if (
        message.startsWith("what is") ||
        message.startsWith("who is") ||
        message.startsWith("how to") ||
        message.startsWith("how does") ||
        message.startsWith("when is") ||
        message.startsWith("where is") ||
        message.startsWith("why does") ||
        message.startsWith("define") ||
        message.startsWith("explain")
    ) {
        speak(`This is what I found about ${message.replace("Siphra","")||message.replace("Sipra","")} on Google.`);
        let query = encodeURIComponent(message);
        window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }

    // Fallback
    else {
        speak("Sorry, I did not understand that command.");
    }
}
