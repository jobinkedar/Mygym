// Daily Gym Workout Application
class WorkoutApp {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = new Date();
        this.completedWorkouts = JSON.parse(localStorage.getItem('completedWorkouts') || '{}');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDateDisplay();
        this.renderCalendar();
        this.renderWorkout();
        this.updateProgressStats();
    }

    setupEventListeners() {
        // Calendar navigation
        document.getElementById('prev-month').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        });

        document.getElementById('next-month').addEventListener('click', () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        });

        // Modal controls
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal();
        });

        window.addEventListener('click', (event) => {
            const modal = document.getElementById('exercise-modal');
            if (event.target === modal) {
                this.closeModal();
            }
        });
    }

    updateDateDisplay() {
        const dateElement = document.getElementById('current-date');
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateElement.textContent = this.selectedDate.toLocaleDateString('en-US', options);
    }

    renderCalendar() {
        const calendarElement = document.getElementById('calendar');
        const monthElement = document.getElementById('current-month');
        
        // Update month display
        const monthOptions = { year: 'numeric', month: 'long' };
        monthElement.textContent = this.currentDate.toLocaleDateString('en-US', monthOptions);

        // Clear calendar
        calendarElement.innerHTML = '';

        // Get first day of month and number of days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        // Add day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            dayHeader.style.fontWeight = 'bold';
            dayHeader.style.color = '#718096';
            calendarElement.appendChild(dayHeader);
        });

        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarElement.appendChild(emptyDay);
        }

        // Add days of month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;

            const dateString = this.formatDate(new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day));
            
            // Check if this is today
            const today = new Date();
            if (this.isSameDate(new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day), today)) {
                dayElement.classList.add('today');
            }

            // Check if this is a workout day
            if (window.WORKOUT_DATA[dateString]) {
                dayElement.classList.add('workout-day');
            }

            // Check if workout is completed
            if (this.completedWorkouts[dateString]) {
                dayElement.classList.add('completed');
            }

            // Add click event
            dayElement.addEventListener('click', () => {
                this.selectedDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);
                this.updateDateDisplay();
                this.renderWorkout();
            });

            calendarElement.appendChild(dayElement);
        }
    }

    renderWorkout() {
        const dateString = this.formatDate(this.selectedDate);
        const workoutData = window.WORKOUT_DATA[dateString];
        const bodyPartsElement = document.getElementById('body-parts');

        console.log('Selected date:', dateString);
        console.log('Workout data:', workoutData);
        console.log('Available workout dates:', Object.keys(window.WORKOUT_DATA || {}));

        if (!workoutData) {
            bodyPartsElement.innerHTML = `
                <div class="no-workout">
                    <h3>No workout scheduled for this day</h3>
                    <p>Enjoy your rest day or add a custom workout!</p>
                    <p><small>Debug: Looking for date ${dateString}</small></p>
                </div>
            `;
            return;
        }

        let workoutHTML = '';

        if (workoutData.bodyParts.includes('Rest Day')) {
            workoutHTML = `
                <div class="rest-day">
                    <h3><i class="fas fa-bed"></i> Rest Day</h3>
                    <p>Your body needs time to recover and grow stronger. Consider:</p>
                    <ul>
                        <li>Light stretching or yoga</li>
                        <li>Walking or light cardio</li>
                        <li>Foam rolling</li>
                        <li>Getting adequate sleep</li>
                    </ul>
                </div>
            `;
        } else {
            workoutData.bodyParts.forEach(bodyPart => {
                const exercises = workoutData.exercises[bodyPart.toLowerCase()];
                if (exercises) {
                    workoutHTML += `
                        <div class="body-part">
                            <h4><i class="fas fa-dumbbell"></i> ${bodyPart}</h4>
                            <div class="exercises">
                                ${exercises.map(exercise => `
                                    <div class="exercise" onclick="app.showExerciseDetails('${exercise.name}', '${bodyPart}')">
                                        <h5>${exercise.name}</h5>
                                        <div class="exercise-info">
                                            <span>${exercise.sets} sets</span>
                                            <span>${exercise.reps} reps</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }
            });
        }

        bodyPartsElement.innerHTML = workoutHTML;
    }

    showExerciseDetails(exerciseName, bodyPart) {
        const dateString = this.formatDate(this.selectedDate);
        const workoutData = window.WORKOUT_DATA[dateString];
        
        if (!workoutData || !workoutData.exercises[bodyPart.toLowerCase()]) return;

        const exercise = workoutData.exercises[bodyPart.toLowerCase()].find(ex => ex.name === exerciseName);
        if (!exercise) return;

        const modal = document.getElementById('exercise-modal');
        const detailsElement = document.getElementById('exercise-details');

        detailsElement.innerHTML = `
            <h3>${exercise.name}</h3>
            <img src="${exercise.image}" alt="${exercise.name}" class="exercise-image" onerror="this.src='https://via.placeholder.com/400x300/4299e1/ffffff?text=Exercise+Image'">
            
            <div class="exercise-specs">
                <div class="spec">
                    <div class="spec-label">Sets</div>
                    <div class="spec-value">${exercise.sets}</div>
                </div>
                <div class="spec">
                    <div class="spec-label">Reps</div>
                    <div class="spec-value">${exercise.reps}</div>
                </div>
                <div class="spec">
                    <div class="spec-label">Rest</div>
                    <div class="spec-value">${exercise.rest}</div>
                </div>
            </div>

            <div class="exercise-instructions">
                <h4>Instructions:</h4>
                <ol>
                    ${exercise.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>

            <div class="exercise-tips">
                <h4>Pro Tips:</h4>
                <p>${exercise.tips}</p>
            </div>

            <div class="exercise-actions">
                <button class="btn btn-primary" onclick="app.markExerciseComplete('${exerciseName}', '${bodyPart}')">
                    <i class="fas fa-check"></i> Mark Complete
                </button>
                <button class="btn btn-secondary" onclick="app.closeModal()">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        `;

        modal.style.display = 'block';
    }

    markExerciseComplete(exerciseName, bodyPart) {
        const dateString = this.formatDate(this.selectedDate);
        
        if (!this.completedWorkouts[dateString]) {
            this.completedWorkouts[dateString] = [];
        }

        const completedExercise = `${bodyPart}: ${exerciseName}`;
        if (!this.completedWorkouts[dateString].includes(completedExercise)) {
            this.completedWorkouts[dateString].push(completedExercise);
            localStorage.setItem('completedWorkouts', JSON.stringify(this.completedWorkouts));
            this.updateProgressStats();
            this.renderCalendar();
            this.closeModal();
            
            // Show success message
            this.showNotification('Exercise completed! Great job!', 'success');
        }
    }

    closeModal() {
        document.getElementById('exercise-modal').style.display = 'none';
    }

    updateProgressStats() {
        const completedCount = Object.keys(this.completedWorkouts).length;
        const totalExercises = Object.values(this.completedWorkouts).reduce((total, exercises) => total + exercises.length, 0);
        
        // Calculate streak (simplified - consecutive days with completed workouts)
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 30; i++) {
            const checkDate = new Date(today);
            checkDate.setDate(today.getDate() - i);
            const dateString = this.formatDate(checkDate);
            if (this.completedWorkouts[dateString] && this.completedWorkouts[dateString].length > 0) {
                streak++;
            } else {
                break;
            }
        }

        document.getElementById('workouts-completed').textContent = completedCount;
        document.getElementById('streak-days').textContent = streak;
        document.getElementById('total-exercises').textContent = totalExercises;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : '#4299e1'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    isSameDate(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    console.log('Workout data available:', !!window.WORKOUT_DATA);
    console.log('Sample workout data:', Object.keys(window.WORKOUT_DATA || {}).slice(0, 5));
    
    window.app = new WorkoutApp();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    .btn {
        padding: 10px 20px;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
        margin: 5px;
    }

    .btn-primary {
        background: #4299e1;
        color: white;
    }

    .btn-primary:hover {
        background: #3182ce;
        transform: translateY(-2px);
    }

    .btn-secondary {
        background: #e2e8f0;
        color: #4a5568;
    }

    .btn-secondary:hover {
        background: #cbd5e0;
    }

    .exercise-actions {
        margin-top: 20px;
        text-align: center;
    }

    .exercise-tips {
        background: #fef5e7;
        border-radius: 8px;
        padding: 15px;
        margin-bottom: 20px;
    }

    .exercise-tips h4 {
        color: #d69e2e;
        margin-bottom: 10px;
    }

    .exercise-tips p {
        color: #744210;
        line-height: 1.6;
    }

    .no-workout, .rest-day {
        text-align: center;
        padding: 40px 20px;
        background: #f7fafc;
        border-radius: 12px;
        color: #718096;
    }

    .rest-day ul {
        text-align: left;
        max-width: 300px;
        margin: 20px auto;
    }

    .rest-day li {
        margin-bottom: 8px;
    }

    .calendar-day-header {
        text-align: center;
        padding: 10px 5px;
        font-weight: bold;
        color: #718096;
        background: #f7fafc;
        border-radius: 8px;
        margin-bottom: 5px;
    }

    .calendar-day.empty {
        background: transparent;
        cursor: default;
    }

    .calendar-day.empty:hover {
        transform: none;
        background: transparent;
    }
`;
document.head.appendChild(style);
