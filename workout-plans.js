// Daily Workout Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('workout-date').textContent = today.toLocaleDateString('en-US', options);
    
    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Timer Modal functionality
    const timerModal = document.getElementById('timer-modal');
    const startTimerBtn = document.getElementById('start-timer');
    const closeModal = document.querySelector('.close');
    const startStopBtn = document.getElementById('start-stop');
    const resetTimerBtn = document.getElementById('reset-timer');
    const startIntervalBtn = document.getElementById('start-interval');
    
    let seconds = 0;
    let minutes = 0;
    let timer;
    let isRunning = false;
    let intervalMode = false;
    let workTime = 30;
    let restTime = 30;
    let currentInterval = 1;
    let isWorkPhase = true;
    
    // Display timer modal
    startTimerBtn.addEventListener('click', function() {
        timerModal.style.display = 'block';
    });
    
    // Close timer modal
    closeModal.addEventListener('click', function() {
        timerModal.style.display = 'none';
        stopTimer();
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === timerModal) {
            timerModal.style.display = 'none';
            stopTimer();
        }
    });
    
    // Start/Stop timer
    startStopBtn.addEventListener('click', function() {
        if (isRunning) {
            stopTimer();
        } else {
            startTimer();
        }
    });
    
    // Reset timer
    resetTimerBtn.addEventListener('click', function() {
        resetTimer();
    });
    
    // Start interval timer
    startIntervalBtn.addEventListener('click', function() {
        if (intervalMode) {
            stopTimer();
            intervalMode = false;
            startIntervalBtn.textContent = 'Start Interval';
            document.getElementById('interval-mode').textContent = 'Ready';
        } else {
            workTime = parseInt(document.getElementById('work-time').value);
            restTime = parseInt(document.getElementById('rest-time').value);
            
            if (workTime < 10 || restTime < 10) {
                alert('Please enter values of at least 10 seconds');
                return;
            }
            
            intervalMode = true;
            startIntervalBtn.textContent = 'Stop Interval';
            startIntervalTimer();
        }
    });
    
    // Timer functions
    function startTimer() {
        isRunning = true;
        startStopBtn.textContent = 'Stop';
        
        timer = setInterval(function() {
            seconds++;
            
            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }
            
            updateDisplay();
        }, 1000);
    }
    
    function stopTimer() {
        isRunning = false;
        startStopBtn.textContent = 'Start';
        clearInterval(timer);
    }
    
    function resetTimer() {
        stopTimer();
        seconds = 0;
        minutes = 0;
        updateDisplay();
        
        if (intervalMode) {
            currentInterval = 1;
            isWorkPhase = true;
            document.getElementById('interval-mode').textContent = 'Work';
            document.getElementById('interval-count').textContent = `Next interval: ${currentInterval}`;
        }
    }
    
    function updateDisplay() {
        const displaySeconds = seconds < 10 ? `0${seconds}` : seconds;
        const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
        
        document.getElementById('seconds').textContent = displaySeconds;
        document.getElementById('minutes').textContent = displayMinutes;
    }
    
    function startIntervalTimer() {
        isRunning = true;
        startStopBtn.textContent = 'Stop';
        
        let currentPhaseTime = isWorkPhase ? workTime : restTime;
        seconds = 0;
        minutes = 0;
        updateDisplay();
        
        document.getElementById('interval-mode').textContent = isWorkPhase ? 'Work' : 'Rest';
        document.getElementById('interval-count').textContent = `Next interval: ${currentInterval}`;
        
        timer = setInterval(function() {
            seconds++;
            
            if (seconds >= currentPhaseTime) {
                // Switch phases
                isWorkPhase = !isWorkPhase;
                
                if (isWorkPhase) {
                    currentInterval++;
                    document.getElementById('interval-count').textContent = `Next interval: ${currentInterval}`;
                }
                
                currentPhaseTime = isWorkPhase ? workTime : restTime;
                seconds = 0;
                minutes = 0;
                
                document.getElementById('interval-mode').textContent = isWorkPhase ? 'Work' : 'Rest';
                
                // Play sound or alert for phase change
                if (typeof Audio !== 'undefined') {
                    const beep = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3');
                    beep.play();
                }
            }
            
            updateDisplay();
        }, 1000);
    }
    
    // Complete workout button
    const completeWorkoutBtn = document.getElementById('complete-workout');
    completeWorkoutBtn.addEventListener('click', function() {
        if (confirm('Have you completed today\'s workout?')) {
            // Here you would typically save the workout completion to a database
            alert('Great job! Your workout has been recorded.');
            
            // Update UI to show completion
            completeWorkoutBtn.textContent = 'Workout Completed!';
            completeWorkoutBtn.style.backgroundColor = '#4CAF50';
            completeWorkoutBtn.disabled = true;
        }
    });
});