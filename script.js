document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('playPause');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const progressBar = document.querySelector('.progress');
    const progressContainer = document.querySelector('.progress-bar');
    const currentTimeSpan = document.querySelector('.current-time');
    const totalTimeSpan = document.querySelector('.total-time');
    const currentTitle = document.querySelector('.current-title');
    const currentArtist = document.querySelector('.current-artist');
    const playlist = document.querySelector('.playlist');
    let currentTrack = document.querySelector('.track-item');

    // Load track
    function loadTrack(trackElement) {
        const src = trackElement.dataset.src;
        const title = trackElement.querySelector('.track-title').textContent;
        const artist = trackElement.querySelector('.track-artist').textContent;

        // Update current track
        currentTrack = trackElement;
        
        // Update audio source
        audioPlayer.src = src;
        
        // Update track info
        currentTitle.textContent = title;
        currentArtist.textContent = artist;
        
        // Update UI
        document.querySelectorAll('.track-item').forEach(item => {
            item.classList.remove('active', 'playing');
        });
        trackElement.classList.add('active');
        
        // Play the track
        playTrack();
    }

    // Play/Pause
    function togglePlay() {
        if (audioPlayer.paused) {
            playTrack();
        } else {
            pauseTrack();
        }
    }

    function playTrack() {
        audioPlayer.play();
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        currentTrack?.classList.add('playing');
        playPauseBtn.classList.add('playing');
    }

    function pauseTrack() {
        audioPlayer.pause();
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        currentTrack?.classList.remove('playing');
        playPauseBtn.classList.remove('playing');
    }

    // Update progress bar
    function updateProgress(e) {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        
        // Update time displays
        currentTimeSpan.textContent = formatTime(currentTime);
        totalTimeSpan.textContent = formatTime(duration);
    }

    // Set progress bar (click or drag)
    let isDragging = false;
    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audioPlayer.duration;
        audioPlayer.currentTime = (clickX / width) * duration;
    }

    // Drag support for progress bar
    progressContainer.addEventListener('mousedown', (e) => {
        isDragging = true;
        setProgress.call(progressContainer, e);
    });
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const rect = progressContainer.getBoundingClientRect();
            const offsetX = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
            const fakeEvent = { offsetX };
            setProgress.call(progressContainer, fakeEvent);
        }
    });
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // Format time
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // Event listeners
    playPauseBtn.addEventListener('click', togglePlay);
    audioPlayer.addEventListener('timeupdate', updateProgress);
    progressContainer.addEventListener('click', setProgress);
    
    audioPlayer.addEventListener('ended', () => {
        pauseTrack();
        // Add auto-play next track functionality if needed
    });

    // Track click
    const trackItems = Array.from(document.querySelectorAll('.track-item'));
    trackItems.forEach(track => {
        track.addEventListener('click', () => loadTrack(track));
    });

    // Next/Prev track
    function playNextTrack() {
        let idx = trackItems.indexOf(currentTrack);
        idx = (idx + 1) % trackItems.length;
        loadTrack(trackItems[idx]);
    }
    function playPrevTrack() {
        let idx = trackItems.indexOf(currentTrack);
        idx = (idx - 1 + trackItems.length) % trackItems.length;
        loadTrack(trackItems[idx]);
    }
    nextBtn.addEventListener('click', playNextTrack);
    prevBtn.addEventListener('click', playPrevTrack);
    audioPlayer.addEventListener('ended', playNextTrack);

    // Initialize first track
    if (currentTrack) {
        loadTrack(currentTrack);
    }
});
