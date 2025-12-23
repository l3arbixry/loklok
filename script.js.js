// Play background music when page loads
window.addEventListener('load', () => {
    const music = document.getElementById('bgMusic');
    music.play().catch(e => {
        // If autoplay is blocked, play on first user interaction
        document.addEventListener('click', () => {
            music.play();
        }, { once: true });
    });
});

// Check if page was just reloaded after continue click
if (sessionStorage.getItem('continueClicked') === 'true') {
    // Show robot verification
    const videoSection = document.querySelector('.video-section');
    videoSection.innerHTML = `
        <p style="margin-bottom: 30px; color: #fafafa; font-size: 18px;">Please click the button below to verify that you are not a robot.</p>
        <button class="watch-btn" id="robotBtn">I am not a robot</button>
    `;
    sessionStorage.removeItem('continueClicked');
    
    // Add click handler for robot button
    document.getElementById('robotBtn').addEventListener('click', () => {
        videoSection.innerHTML = `
            <p style="margin-bottom: 30px; color: #ffffff; font-size: 18px;">Please wait <span id="finalCountdown">20</span> seconds...</p>
        `;
        
        let finalTime = 20;
        const finalCountdownEl = document.getElementById('finalCountdown');
        
        const finalTimer = setInterval(() => {
            finalTime--;
            finalCountdownEl.textContent = finalTime;
            
            if (finalTime <= 0) {
                clearInterval(finalTimer);
                // Open link in full screen
                const newWindow = window.open('https://files.catbox.moe/5ap5ql.jpeg', '_blank');
                if (newWindow) {
                    newWindow.focus();
                    // Try to make it fullscreen
                    setTimeout(() => {
                        if (newWindow.document.documentElement.requestFullscreen) {
                            newWindow.document.documentElement.requestFullscreen();
                        } else if (newWindow.document.documentElement.webkitRequestFullscreen) {
                            newWindow.document.documentElement.webkitRequestFullscreen();
                        } else if (newWindow.document.documentElement.msRequestFullscreen) {
                            newWindow.document.documentElement.msRequestFullscreen();
                        }
                    }, 500);
                }
            }
        }, 1000);
    });
} else {
    // Show countdown timer
    let timeLeft = 20;
    const countdownEl = document.getElementById('countdown');
    const continueBtn = document.getElementById('continueBtn');
    
    const timer = setInterval(() => {
        timeLeft--;
        countdownEl.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            continueBtn.disabled = false;
            continueBtn.style.opacity = '1';
            continueBtn.style.cursor = 'pointer';
            countdownEl.parentElement.innerHTML = 'Please click the button below to continue.';
        }
    }, 1000);

    continueBtn.addEventListener('click', () => {
        if (!continueBtn.disabled) {
            const videoSection = document.querySelector('.video-section');
            videoSection.innerHTML = `
                <p style="margin-bottom: 20px; color: #fafafa; font-size: 18px;">Enter password to continue:</p>
                <input type="password" id="passwordInput" placeholder="Enter password" style="padding: 12px 20px; font-size: 16px; border: 2px solid #dee2e6; border-radius: 8px; margin-bottom: 20px; width: 300px; max-width: 90%;">
                <br>
                <button class="watch-btn" id="submitPassword">Submit</button>
                <p id="errorMsg" style="color: #dc3545; margin-top: 15px; display: none;">Incorrect password!</p>
            `;
            
            document.getElementById('submitPassword').addEventListener('click', () => {
                const password = document.getElementById('passwordInput').value;
                if (password === 'khbar frasak') {
                    sessionStorage.setItem('continueClicked', 'true');
                    location.reload();
                } else {
                    document.getElementById('errorMsg').style.display = 'block';
                }
            });
            
            // Allow Enter key to submit
            document.getElementById('passwordInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    document.getElementById('submitPassword').click();
                }
            });
        }
    });
}