# Daily Gym Workout Application

A comprehensive 3-month daily gym workout application with proper exercise positions, images, and progress tracking.

## Features

### 🏋️ **Structured Workout Plan**
- **3-month progressive program** with 2 body parts per day
- **6-day workout split** with 1 rest day per week
- **Proper exercise form** with detailed instructions and tips
- **High-quality exercise images** for proper positioning

### 📅 **Interactive Calendar**
- **Monthly calendar view** with workout day indicators
- **Progress tracking** with completed workout markers
- **Easy navigation** between months and days
- **Visual feedback** for workout completion

### 💪 **Exercise Details**
- **Detailed exercise instructions** with step-by-step guidance
- **Proper form tips** to prevent injuries
- **Sets, reps, and rest periods** clearly displayed
- **Exercise images** showing correct positioning
- **Modal popup** for detailed exercise information

### 📊 **Progress Tracking**
- **Workout completion counter**
- **Streak tracking** for consecutive workout days
- **Total exercises completed**
- **Local storage** to save your progress

## Workout Schedule

### Week 1-4: Foundation Building
- **Day 1**: Chest + Triceps
- **Day 2**: Back + Biceps  
- **Day 3**: Legs + Shoulders
- **Day 4**: Chest + Triceps
- **Day 5**: Back + Biceps
- **Day 6**: Legs + Shoulders
- **Day 7**: Rest Day

### Body Parts Covered
- **Chest**: Push-ups, Dumbbell Press, Incline Push-ups, Flyes
- **Triceps**: Dips, Overhead Extensions, Close-grip Push-ups, Kickbacks
- **Back**: Pull-ups, Bent-over Rows, Lat Pulldowns, Cable Rows
- **Biceps**: Curls, Hammer Curls, Concentration Curls, Preacher Curls
- **Legs**: Squats, Lunges, Deadlifts, Calf Raises
- **Shoulders**: Shoulder Press, Lateral Raises, Front Raises, Rear Delt Flyes

## How to Use

### 1. **Getting Started**
- Open `index.html` in your web browser
- The application will load with today's workout
- Use the calendar to navigate between different days

### 2. **Viewing Workouts**
- Click on any day in the calendar to view that day's workout
- Workout days are highlighted in green
- Completed workouts show a checkmark

### 3. **Exercise Details**
- Click on any exercise card to view detailed instructions
- Modal popup shows:
  - Exercise image with proper form
  - Step-by-step instructions
  - Sets, reps, and rest periods
  - Pro tips for better form

### 4. **Tracking Progress**
- Click "Mark Complete" after finishing an exercise
- Your progress is automatically saved locally
- View your stats in the Progress Tracking section

### 5. **Navigation**
- Use arrow buttons to navigate between months
- Click on calendar days to switch between workouts
- Close exercise modals by clicking the X or outside the modal

## Technical Details

### Files Structure
```
├── index.html          # Main application interface
├── styles.css          # Styling and responsive design
├── app.js             # Main application logic
├── workout-data.js    # Exercise data and workout plans
└── package.json       # Project configuration
```

### Technologies Used
- **HTML5** for structure
- **CSS3** with modern features (Grid, Flexbox, animations)
- **Vanilla JavaScript** for functionality
- **Local Storage** for data persistence
- **Font Awesome** icons for better UX
- **Unsplash** images for exercise demonstrations

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

### Adding New Exercises
1. Edit `workout-data.js`
2. Add new exercises to the appropriate body part arrays
3. Include: name, sets, reps, rest, image URL, instructions, and tips

### Modifying Workout Schedule
1. Update the `SIMPLIFIED_WORKOUT_PLAN` object
2. Change body parts and exercise combinations
3. Adjust the calendar generation logic if needed

### Styling Changes
1. Modify `styles.css` for visual changes
2. Update color scheme, fonts, or layout
3. Add new CSS animations or transitions

## Getting Started

### Option 1: Direct File Opening
1. Download all files to a folder
2. Open `index.html` in your web browser
3. Start your workout journey!

### Option 2: Local Server (Recommended)
1. Open terminal/command prompt
2. Navigate to the project folder
3. Run: `python -m http.server 8000`
4. Open browser to `http://localhost:8000`

## Tips for Success

### 🎯 **Consistency is Key**
- Follow the 6-day workout schedule
- Don't skip rest days - they're crucial for recovery
- Track your progress to stay motivated

### 🏃 **Proper Form First**
- Always prioritize form over weight
- Start with lighter weights to perfect technique
- Use the exercise images as reference

### 📈 **Progressive Overload**
- Gradually increase weight or reps over time
- Track your improvements in the app
- Challenge yourself while maintaining proper form

### 💧 **Recovery**
- Stay hydrated throughout workouts
- Get adequate sleep (7-9 hours)
- Use rest days for light activity or stretching

## Support

If you encounter any issues or have questions:
1. Check that all files are in the same directory
2. Ensure your browser supports modern JavaScript
3. Try refreshing the page or clearing browser cache

---

**Start your fitness journey today! 💪**
