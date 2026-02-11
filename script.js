// love calculator thing for valentines
// keeping track of stuff shi
let noClickCount = 0;
let yesScale = 1;

// all the sound files
const SOUNDS = {
    loading: 'sounds/freesound_community-048361_slide-whistle-65045.wav',
    error: 'sounds/freesound_community-windows-error-sound-effect-35894.mp3',
    correct: 'sounds/dragon-studio-correct-472358.mp3',
    grow: 'sounds/tanweraman-flesh-growing-horror-392360.mp3',
    explode: 'sounds/freesounds123-ballon-pop-360885.mp3',
    anime: 'sounds/Anime.wav'
};

const NO_BUTTON_SIZE = { width: 100, height: 51 };
const MAX_NO_CLICKS = 5;

// main function that does the calculation
function calculateLove() {
    const calculateBtn = document.getElementById('calculateBtn');
    calculateBtn.disabled = true;
    
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    
    resetDisplay();
    
    // check if both names are filled
    if (!name1 || !name2) {
        showError("Please enter both names");
        showRetryButton();
        return;
    }
    
    const n1 = name1.toLowerCase();
    const n2 = name2.toLowerCase();
    
    // checking if its erwin and reign
    const isErwinAndReign = (n1 === "erwin" && n2 === "reign") || (n1 === "reign" && n2 === "erwin");
    const involvesOneButNotBoth = (n1 === "erwin" || n1 === "reign" || n2 === "erwin" || n2 === "reign") && !isErwinAndReign;
    
    // if one of them is with someone else lol
    if (involvesOneButNotBoth) {
        handleAccessDenied();
        return;
    }
    
    showProgress();
    playSound(SOUNDS.loading, 5200);
    
    // special case for the couple
    if (isErwinAndReign) {
        handleSpecialCouple();
    } else {
        handleRandomCouple(); // everyone else gets random score
    }
}

// clears everything on screen
function resetDisplay() {
    const progress = document.querySelector('.progress');
    const bar = document.querySelector('.progress-bar');
    const result = document.querySelector('.result');
    const errors = document.querySelector('.errors');
    const invite = document.querySelector('.invite');
    
    progress.style.display = "none";
    bar.style.width = "0%";
    result.textContent = "";
    errors.textContent = "";
    invite.style.display = "none";
}

// shows the loading bar
function showProgress() {
    document.querySelector('.progress').style.display = "block";
}

// plays a sound file
function playSound(soundPath, duration = null) {
    const sound = new Audio(soundPath);
    sound.play();
    if (duration) {
        setTimeout(() => sound.pause(), duration);
    }
    return sound;
}

// when someone tries to pair with wrong person
function handleAccessDenied() {
    setTimeout(() => playSound(SOUNDS.error), 500);
    setTimeout(() => {
        const result = document.querySelector('.result');
        result.innerHTML = '<div style="background: linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%); padding: 20px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); border: 3px solid #8b0000;"><h2 style="color: white; font-size: 2em; margin: 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">🚫 ACCESS DENIED 🚫</h2><p style="color: #ffcccc; margin: 10px 0 0 0; font-size: 1.1em;">Compatibility Score: 0%</p></div>';
        showRetryButton();
    }, 1000);
}

// special animation for erwin and reign heehee
function handleSpecialCouple() {
    const bar = document.querySelector('.progress-bar');
    let width = 0;
    
    const loading = setInterval(() => {
        if (width < 99) {
            width++;
            bar.style.width = width + "%";
        } else {
            clearInterval(loading);
            showWindowsError();
        }
    }, 50);
}

// fake windows xp error 
function showWindowsError() {
    setTimeout(() => {
        const errors = document.querySelector('.errors');
        errors.innerHTML = `
            <div style="background: #C0C0C0; border: 2px solid #000; padding: 3px; max-width: 400px; margin: 20px auto; font-family: 'Tahoma', sans-serif;">
                <div style="background: linear-gradient(to right, #0054E3, #1084D0); color: white; padding: 3px 5px; font-size: 12px; font-weight: bold; display: flex; justify-content: space-between;">
                    <span>Love Calculator - Application Error</span>
                    <span style="cursor: pointer;">X</span>
                </div>
                <div style="background: white; padding: 15px; border: 1px solid #000; margin-top: 2px;">
                    <div style="display: flex; align-items: flex-start; gap: 10px;">
                        <div style="color: red; font-size: 30px; font-weight: bold;">✖</div>
                        <div style="text-align: left; font-size: 11px; color: #000;">
                            <p style="margin: 0 0 10px 0;">Love Calculator has encountered a problem and needs to close. We are sorry for the inconvenience.</p>
                            <p style="margin: 0 0 10px 0; font-size: 10px; color: #666;">Error signature:<br/>AppName: love_calculator.exe AppVer: 1.0.0.0 ModName: kernel32.dll<br/>Offset: 0x00012aff</p>
                            <p style="margin: 0; font-size: 11px; color: #000;">Press OK to continue.</p>
                        </div>
                    </div>
                    <div style="text-align: right; margin-top: 10px;">
                        <button onclick="handleOkClick()" style="background: #ECE9D8; border: 1px solid #000; padding: 3px 20px; font-family: 'Tahoma', sans-serif; font-size: 11px; cursor: pointer;">OK</button>
                    </div>
                </div>
            </div>
        `;
    }, 1000);
    
    setTimeout(() => playSound(SOUNDS.error), 500);
}

// for random people who arent the special couple
function handleRandomCouple() {
    const bar = document.querySelector('.progress-bar');
    const result = document.querySelector('.result');
    let progressValue = 0;
    const randomTarget = Math.floor(Math.random() * 60) + 10;
    
    const loadingRandom = setInterval(() => {
        if (progressValue >= 100) {
            clearInterval(loadingRandom);
            playSound(SOUNDS.correct);
            
            const emoji = getEmojiForScore(randomTarget);
            result.innerHTML = `<div style="background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); padding: 15px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);"><h3 style="color: #333; margin: 0; font-size: 1.5em;">${emoji} Compatibility Score: ${randomTarget}% ${emoji}</h3></div>`;
            showRetryButton();
        } else {
            progressValue++;
            bar.style.width = Math.min(progressValue, 100) + "%";
        }
    }, 50);
}

// picks emoji based on score
function getEmojiForScore(score) {
    if (score <= 25) return '💔';
    if (score <= 50) return '😐';
    if (score <= 75) return '😊';
    return '💖';
}

// shows error msg
function showError(message) {
    document.querySelector('.result').textContent = message;
}

// when u click ok on the fake error
function handleOkClick() {
    document.querySelector('.errors').innerHTML = '';
    document.querySelector('.result').innerHTML = '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);"><h2 style="color: white; font-size: 2.5em; margin: 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">💖 Compatibility Score: ∞% 💖</h2></div>';
    document.querySelector('.invite').innerHTML = '<div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 15px 30px; border-radius: 10px; font-size: 1.3em; color: white; text-shadow: 1px 1px 2px rgba(0,0,0,0.2); box-shadow: 0 5px 15px rgba(0,0,0,0.2);">Will you be my Valentine, Reign? 💕</div>';
    document.querySelector('.invite').style.display = 'block';
    document.getElementById('buttonsContainer').style.display = 'block';
    
    confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 } });
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.8 } });
}

// when no button gets clicked
function handleNo() {
    noClickCount++;
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    
    if (noClickCount >= MAX_NO_CLICKS) {
        playSound(SOUNDS.explode);
        noBtn.style.display = 'none';
        return;
    }
    
    playSound(SOUNDS.grow, 1000);
    
    yesScale += 0.5;
    yesBtn.style.transform = `scale(${yesScale})`;
    
    moveNoButtonRandomly(noBtn, yesBtn);
}

// makes the no button jump around
function moveNoButtonRandomly(noBtn, yesBtn) {
    const container = document.getElementById('buttonsContainer');
    const yesRect = yesBtn.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    let randomX, randomY, attempts = 0;
    const maxAttempts = 50;
    
    // keep trying until we find a spot that doesnt overlap
    do {
        randomX = Math.random() * (container.offsetWidth - NO_BUTTON_SIZE.width);
        randomY = Math.random() * (container.offsetHeight - NO_BUTTON_SIZE.height);
        
        const noBtnLeft = containerRect.left + randomX;
        const noBtnTop = containerRect.top + randomY;
        const noBtnRight = noBtnLeft + NO_BUTTON_SIZE.width;
        const noBtnBottom = noBtnTop + NO_BUTTON_SIZE.height;
        
        const collides = !(noBtnRight < yesRect.left || noBtnLeft > yesRect.right || 
                          noBtnBottom < yesRect.top || noBtnTop > yesRect.bottom);
        
        if (!collides) break;
        attempts++;
    } while (attempts < maxAttempts);
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transform = 'none';
}

// when yes button is clicked
function handleYes() {
    const animeSound = playSound(SOUNDS.anime);
    animeSound.loop = true;
    
    confetti({ particleCount: 300, spread: 100, origin: { y: 0.6 } });
    
    document.getElementById('buttonsContainer').innerHTML = `
        <div style="display: flex; justify-content: center; align-items: center; gap: 20px; margin-top: 20px; flex-wrap: wrap;">
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
            </div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 15px;">
                <h2 style="color: #4CAF50; font-size: 1.8em; margin: 0; text-shadow: 2px 2px 4px rgba(0,0,0,0.2); text-align: center;">💖 I'll see you on Valentine's Day then! 😎</h2>
                <img src="gif/me.png" style="width: 200px; height: auto;">
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
                <img src="gif/dog.gif" style="width: 100px; height: 100px; mix-blend-mode: multiply;">
            </div>
        </div>
    `;
}

// shows the retry button
function showRetryButton() {
    document.getElementById('retryBtn').style.display = 'inline-block';
}

// resets everything to start over
function retryCalculation() {
    document.getElementById('calculateBtn').disabled = false;
    document.getElementById('retryBtn').style.display = 'none';
    document.getElementById('name1').value = '';
    document.getElementById('name2').value = '';
    document.querySelector('.result').textContent = '';
    document.querySelector('.errors').innerHTML = '';
    document.querySelector('.invite').style.display = 'none';
    document.getElementById('buttonsContainer').style.display = 'none';
    document.querySelector('.progress').style.display = 'none';
    document.querySelector('.progress-bar').style.width = '0%';
    
    noClickCount = 0;
    yesScale = 1;
}
