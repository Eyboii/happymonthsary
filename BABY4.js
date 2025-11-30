// Voice Player JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('voiceAudio');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const progressFill = document.getElementById('progressFill');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const voicePlayerSection = document.querySelector('.voice-player-section');
    
    // Show voice player after envelope is opened
    function showVoicePlayer() {
        setTimeout(() => {
            voicePlayerSection.classList.add('show');
        }, 1000);
    }
    
    // Listen for envelope opening events
    const upPaper = document.querySelector('.js-up-paper');
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.target.classList.contains('js-up-paper') && 
                parseFloat(window.getComputedStyle(mutation.target).bottom) < 50) {
                showVoicePlayer();
                observer.disconnect();
            }
        });
    });
    
    observer.observe(upPaper, { 
        attributes: true, 
        attributeFilter: ['style'] 
    });
    
    // Audio control functions
    function playAudio() {
        audio.play();
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
    }
    
    function pauseAudio() {
        audio.pause();
        playBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
    }
    
    // Update progress bar
    function updateProgress() {
        const { currentTime, duration } = audio;
        const progressPercent = (currentTime / duration) * 100;
        progressFill.style.width = `${progressPercent}%`;
        
        // Update current time
        const currentMinutes = Math.floor(currentTime / 60);
        const currentSeconds = Math.floor(currentTime % 60);
        currentTimeEl.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
    }
    
    // Update duration when metadata loads
    audio.addEventListener('loadedmetadata', function() {
        const duration = audio.duration;
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60);
        durationEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    });
    
    // Update progress while playing
    audio.addEventListener('timeupdate', updateProgress);
    
    // Reset controls when audio ends
    audio.addEventListener('ended', function() {
        playBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
        progressFill.style.width = '0%';
        currentTimeEl.textContent = '0:00';
    });
    
    // Event listeners for buttons
    playBtn.addEventListener('click', playAudio);
    pauseBtn.addEventListener('click', pauseAudio);
    
    // Keyboard controls
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            if (audio.paused) {
                playAudio();
            } else {
                pauseAudio();
            }
        }
    });
    
    // Click on progress bar to seek
    const progressBar = document.querySelector('.progress-bar');
    progressBar.addEventListener('click', function(e) {
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const percentage = clickX / width;
        audio.currentTime = percentage * audio.duration;
    });
});