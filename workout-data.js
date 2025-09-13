// 3-Month Daily Gym Workout Plan
// Each day focuses on 2 body parts with proper exercises and form guidance

// Exercise-specific image mapping for better visual representation
const EXERCISE_IMAGES = {
    // Chest exercises
    'Push-ups': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Dumbbell Chest Press': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Incline Dumbbell Press': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Dumbbell Flyes': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    
    // Tricep exercises
    'Tricep Dips': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Overhead Tricep Extension': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Close-grip Push-ups': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Tricep Kickbacks': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    
    // Back exercises
    'Pull-ups/Assisted Pull-ups': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Bent-over Row': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Lat Pulldowns': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Seated Cable Row': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    
    // Bicep exercises
    'Bicep Curls': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Hammer Curls': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Concentration Curls': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Preacher Curls': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    
    // Leg exercises
    'Squats': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Lunges': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Deadlifts': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Calf Raises': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    
    // Shoulder exercises
    'Shoulder Press': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
    'Lateral Raises': 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop&q=80',
    'Front Raises': 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop&q=80',
    'Rear Delt Flyes': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80'
};

// Function to get exercise image with fallback
function getExerciseImage(exerciseName) {
    return EXERCISE_IMAGES[exerciseName] || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80';
}

const WORKOUT_PLAN = {
    // Month 1: Foundation Building
    month1: {
        week1: {
            day1: {
                bodyParts: ['Chest', 'Triceps'],
                exercises: {
                    chest: [
                        {
                            name: 'Push-ups',
                            sets: 3,
                            reps: '10-15',
                            rest: '60s',
                            image: getExerciseImage('Push-ups'),
                            instructions: [
                                'Start in plank position with hands slightly wider than shoulders',
                                'Keep your body in a straight line from head to heels',
                                'Lower your chest to the ground by bending elbows',
                                'Push back up to starting position',
                                'Keep core tight throughout the movement'
                            ],
                            tips: 'Keep your elbows at 45-degree angle to your body for optimal chest engagement'
                        },
                        {
                            name: 'Dumbbell Chest Press',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: getExerciseImage('Dumbbell Chest Press'),
                            instructions: [
                                'Lie on bench with dumbbells at chest level',
                                'Press weights up until arms are fully extended',
                                'Lower weights slowly to chest level',
                                'Keep feet flat on floor for stability',
                                'Maintain slight arch in lower back'
                            ],
                            tips: 'Focus on controlled movement and full range of motion'
                        },
                        {
                            name: 'Incline Dumbbell Press',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: getExerciseImage('Incline Dumbbell Press'),
                            instructions: [
                                'Set bench to 30-45 degree incline',
                                'Lie back with dumbbells at chest level',
                                'Press weights up and slightly together',
                                'Lower weights slowly with control',
                                'Focus on upper chest activation'
                            ],
                            tips: 'Use a slight incline to target upper chest muscles'
                        },
                        {
                            name: 'Dumbbell Flyes',
                            sets: 3,
                            reps: '10-12',
                            rest: '90s',
                            image: getExerciseImage('Dumbbell Flyes'),
                            instructions: [
                                'Lie on bench holding dumbbells above chest',
                                'Lower weights in wide arc until chest stretch',
                                'Bring weights back together above chest',
                                'Keep slight bend in elbows throughout',
                                'Focus on chest muscle stretch and contraction'
                            ],
                            tips: 'Don\'t go too heavy - focus on the stretch and squeeze'
                        }
                    ],
                    triceps: [
                        {
                            name: 'Tricep Dips',
                            sets: 3,
                            reps: '8-12',
                            rest: '60s',
                            image: getExerciseImage('Tricep Dips'),
                            instructions: [
                                'Sit on edge of bench with hands gripping the edge',
                                'Slide forward so your body is off the bench',
                                'Lower your body by bending elbows to 90 degrees',
                                'Push back up to starting position',
                                'Keep legs extended or bent for easier variation'
                            ],
                            tips: 'Keep your elbows close to your body throughout the movement'
                        },
                        {
                            name: 'Overhead Tricep Extension',
                            sets: 3,
                            reps: '10-15',
                            rest: '60s',
                            image: getExerciseImage('Overhead Tricep Extension'),
                            instructions: [
                                'Hold dumbbell with both hands overhead',
                                'Lower weight behind head by bending elbows',
                                'Extend arms back to starting position',
                                'Keep core engaged and back straight',
                                'Focus on tricep contraction at the top'
                            ],
                            tips: 'Keep elbows pointing forward and minimize shoulder movement'
                        },
                        {
                            name: 'Close-grip Push-ups',
                            sets: 3,
                            reps: '8-12',
                            rest: '60s',
                            image: getExerciseImage('Close-grip Push-ups'),
                            instructions: [
                                'Start in push-up position with hands close together',
                                'Keep elbows close to body',
                                'Lower chest to ground',
                                'Push back up focusing on tricep extension',
                                'Keep body straight throughout'
                            ],
                            tips: 'Hands should be directly under shoulders or slightly closer'
                        },
                        {
                            name: 'Tricep Kickbacks',
                            sets: 3,
                            reps: '12-15 each arm',
                            rest: '60s',
                            image: getExerciseImage('Tricep Kickbacks'),
                            instructions: [
                                'Bend forward at hips, support with other hand',
                                'Hold dumbbell with elbow at 90 degrees',
                                'Extend arm back until tricep is fully contracted',
                                'Lower weight slowly with control',
                                'Keep upper arm stationary'
                            ],
                            tips: 'Focus on isolating the tricep muscle'
                        }
                    ]
                }
            },
            day2: {
                bodyParts: ['Back', 'Biceps'],
                exercises: {
                    back: [
                        {
                            name: 'Pull-ups/Assisted Pull-ups',
                            sets: 3,
                            reps: '5-10',
                            rest: '90s',
                            image: getExerciseImage('Pull-ups/Assisted Pull-ups'),
                            instructions: [
                                'Hang from bar with palms facing away',
                                'Pull your body up until chin clears the bar',
                                'Lower yourself slowly to full extension',
                                'Engage your lats and keep core tight',
                                'Use assisted machine if needed'
                            ],
                            tips: 'Focus on pulling with your back muscles, not just your arms'
                        },
                        {
                            name: 'Bent-over Row',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: getExerciseImage('Bent-over Row'),
                            instructions: [
                                'Stand with feet hip-width apart, knees slightly bent',
                                'Hinge at hips to lean forward 45 degrees',
                                'Pull dumbbells to your sides, squeezing shoulder blades',
                                'Lower weights slowly with control',
                                'Keep back straight and core engaged'
                            ],
                            tips: 'Imagine pulling your elbows back behind you'
                        },
                        {
                            name: 'Lat Pulldowns',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: getExerciseImage('Lat Pulldowns'),
                            instructions: [
                                'Sit at lat pulldown machine',
                                'Grip bar wider than shoulders',
                                'Pull bar down to upper chest',
                                'Squeeze shoulder blades together',
                                'Control the weight back up slowly'
                            ],
                            tips: 'Lean back slightly and pull with your lats, not just arms'
                        },
                        {
                            name: 'Seated Cable Row',
                            sets: 3,
                            reps: '10-12',
                            rest: '90s',
                            image: getExerciseImage('Seated Cable Row'),
                            instructions: [
                                'Sit at cable row machine',
                                'Pull handle to lower chest/upper abdomen',
                                'Squeeze shoulder blades together',
                                'Return handle slowly with control',
                                'Keep chest up and core engaged'
                            ],
                            tips: 'Focus on pulling with your back muscles'
                        }
                    ],
                    biceps: [
                        {
                            name: 'Bicep Curls',
                            sets: 3,
                            reps: '10-15',
                            rest: '60s',
                            image: getExerciseImage('Bicep Curls'),
                            instructions: [
                                'Stand with dumbbells at your sides',
                                'Curl weights up by flexing biceps',
                                'Squeeze biceps at the top of movement',
                                'Lower weights slowly with control',
                                'Keep elbows stationary at your sides'
                            ],
                            tips: 'Avoid swinging the weights - use controlled movement'
                        },
                        {
                            name: 'Hammer Curls',
                            sets: 3,
                            reps: '10-15',
                            rest: '60s',
                            image: getExerciseImage('Hammer Curls'),
                            instructions: [
                                'Hold dumbbells with neutral grip (palms facing each other)',
                                'Curl weights up keeping neutral grip',
                                'Squeeze biceps at the top',
                                'Lower weights slowly',
                                'This targets both biceps and forearms'
                            ],
                            tips: 'Keep wrists straight throughout the movement'
                        },
                        {
                            name: 'Concentration Curls',
                            sets: 3,
                            reps: '10-12 each arm',
                            rest: '60s',
                            image: getExerciseImage('Concentration Curls'),
                            instructions: [
                                'Sit and rest elbow on inner thigh',
                                'Curl dumbbell up focusing on bicep',
                                'Squeeze bicep at the top',
                                'Lower weight slowly with control',
                                'Complete all reps on one arm before switching'
                            ],
                            tips: 'This isolates the bicep completely'
                        },
                        {
                            name: 'Preacher Curls',
                            sets: 3,
                            reps: '10-12',
                            rest: '60s',
                            image: getExerciseImage('Preacher Curls'),
                            instructions: [
                                'Sit at preacher curl bench',
                                'Rest arms on angled pad',
                                'Curl weights up slowly',
                                'Squeeze biceps at the top',
                                'Lower weights with control'
                            ],
                            tips: 'This prevents cheating and ensures strict form'
                        }
                    ]
                }
            },
            day3: {
                bodyParts: ['Legs', 'Shoulders'],
                exercises: {
                    legs: [
                        {
                            name: 'Squats',
                            sets: 3,
                            reps: '12-15',
                            rest: '90s',
                            image: getExerciseImage('Squats'),
                            instructions: [
                                'Stand with feet shoulder-width apart',
                                'Lower your body as if sitting back into a chair',
                                'Keep knees behind toes and chest up',
                                'Go down until thighs are parallel to floor',
                                'Push through heels to return to standing'
                            ],
                            tips: 'Keep your weight on your heels and maintain neutral spine'
                        },
                        {
                            name: 'Lunges',
                            sets: 3,
                            reps: '10 each leg',
                            rest: '60s',
                            image: getExerciseImage('Lunges'),
                            instructions: [
                                'Step forward with one leg into lunge position',
                                'Lower your body until both knees are at 90 degrees',
                                'Push back to starting position',
                                'Alternate legs for each rep',
                                'Keep torso upright throughout movement'
                            ],
                            tips: 'Don\'t let your front knee go past your toes'
                        },
                        {
                            name: 'Deadlifts',
                            sets: 3,
                            reps: '8-10',
                            rest: '120s',
                            image: getExerciseImage('Deadlifts'),
                            instructions: [
                                'Stand with feet hip-width apart',
                                'Bend at hips and knees to lower weight',
                                'Keep back straight and chest up',
                                'Drive through heels to stand up',
                                'Keep weight close to body throughout'
                            ],
                            tips: 'Start with lighter weight to perfect form first'
                        },
                        {
                            name: 'Calf Raises',
                            sets: 3,
                            reps: '15-20',
                            rest: '60s',
                            image: getExerciseImage('Calf Raises'),
                            instructions: [
                                'Stand on edge of step or platform',
                                'Rise up onto toes as high as possible',
                                'Lower heels below step level',
                                'Feel stretch in calves',
                                'Repeat for full range of motion'
                            ],
                            tips: 'Hold dumbbells for added resistance'
                        }
                    ],
                    shoulders: [
                        {
                            name: 'Shoulder Press',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: getExerciseImage('Shoulder Press'),
                            instructions: [
                                'Start with dumbbells at shoulder level',
                                'Press weights straight up overhead',
                                'Lower weights slowly to starting position',
                                'Keep core tight and back straight',
                                'Don\'t arch your back excessively'
                            ],
                            tips: 'Press straight up, not forward or backward'
                        },
                        {
                            name: 'Lateral Raises',
                            sets: 3,
                            reps: '12-15',
                            rest: '60s',
                            image: getExerciseImage('Lateral Raises'),
                            instructions: [
                                'Hold dumbbells at your sides',
                                'Raise arms out to sides until parallel to floor',
                                'Lower weights slowly with control',
                                'Keep slight bend in elbows',
                                'Focus on lifting with shoulders, not momentum'
                            ],
                            tips: 'Use lighter weights and focus on perfect form'
                        },
                        {
                            name: 'Front Raises',
                            sets: 3,
                            reps: '10-12',
                            rest: '60s',
                            image: getExerciseImage('Front Raises'),
                            instructions: [
                                'Hold dumbbells at your sides',
                                'Raise weights straight up in front',
                                'Lift to shoulder height',
                                'Lower weights slowly with control',
                                'Keep slight bend in elbows'
                            ],
                            tips: 'Use lighter weights and focus on front deltoid'
                        },
                        {
                            name: 'Rear Delt Flyes',
                            sets: 3,
                            reps: '12-15',
                            rest: '60s',
                            image: getExerciseImage('Rear Delt Flyes'),
                            instructions: [
                                'Bend forward at hips',
                                'Hold dumbbells with arms slightly bent',
                                'Raise weights out to sides',
                                'Squeeze shoulder blades together',
                                'Lower weights slowly'
                            ],
                            tips: 'This targets the often-neglected rear deltoids'
                        }
                    ]
                }
            },
            day4: {
                bodyParts: ['Chest', 'Triceps'],
                exercises: {
                    chest: [
                        {
                            name: 'Incline Push-ups',
                            sets: 3,
                            reps: '10-15',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop',
                            instructions: [
                                'Place hands on elevated surface (bench/step)',
                                'Keep body in straight line',
                                'Lower chest to surface',
                                'Push back up to starting position',
                                'This targets upper chest more'
                            ],
                            tips: 'Adjust elevation height to match your fitness level'
                        },
                        {
                            name: 'Dumbbell Flyes',
                            sets: 3,
                            reps: '10-12',
                            rest: '90s',
                            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
                            instructions: [
                                'Lie on bench holding dumbbells above chest',
                                'Lower weights in wide arc until chest stretch',
                                'Bring weights back together above chest',
                                'Keep slight bend in elbows throughout',
                                'Focus on chest muscle stretch and contraction'
                            ],
                            tips: 'Don\'t go too heavy - focus on the stretch and squeeze'
                        }
                    ],
                    triceps: [
                        {
                            name: 'Close-grip Push-ups',
                            sets: 3,
                            reps: '8-12',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
                            instructions: [
                                'Start in push-up position with hands close together',
                                'Keep elbows close to body',
                                'Lower chest to ground',
                                'Push back up focusing on tricep extension',
                                'Keep body straight throughout'
                            ],
                            tips: 'Hands should be directly under shoulders or slightly closer'
                        },
                        {
                            name: 'Tricep Kickbacks',
                            sets: 3,
                            reps: '12-15 each arm',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop',
                            instructions: [
                                'Bend forward at hips, support with other hand',
                                'Hold dumbbell with elbow at 90 degrees',
                                'Extend arm back until tricep is fully contracted',
                                'Lower weight slowly with control',
                                'Keep upper arm stationary'
                            ],
                            tips: 'Focus on isolating the tricep muscle'
                        }
                    ]
                }
            },
            day5: {
                bodyParts: ['Back', 'Biceps'],
                exercises: {
                    back: [
                        {
                            name: 'Lat Pulldowns',
                            sets: 3,
                            reps: '8-12',
                            rest: '90s',
                            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
                            instructions: [
                                'Sit at lat pulldown machine',
                                'Grip bar wider than shoulders',
                                'Pull bar down to upper chest',
                                'Squeeze shoulder blades together',
                                'Control the weight back up slowly'
                            ],
                            tips: 'Lean back slightly and pull with your lats, not just arms'
                        },
                        {
                            name: 'Seated Cable Row',
                            sets: 3,
                            reps: '10-12',
                            rest: '90s',
                            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
                            instructions: [
                                'Sit at cable row machine',
                                'Pull handle to lower chest/upper abdomen',
                                'Squeeze shoulder blades together',
                                'Return handle slowly with control',
                                'Keep chest up and core engaged'
                            ],
                            tips: 'Focus on pulling with your back muscles'
                        }
                    ],
                    biceps: [
                        {
                            name: 'Concentration Curls',
                            sets: 3,
                            reps: '10-12 each arm',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop',
                            instructions: [
                                'Sit and rest elbow on inner thigh',
                                'Curl dumbbell up focusing on bicep',
                                'Squeeze bicep at the top',
                                'Lower weight slowly with control',
                                'Complete all reps on one arm before switching'
                            ],
                            tips: 'This isolates the bicep completely'
                        },
                        {
                            name: 'Preacher Curls',
                            sets: 3,
                            reps: '10-12',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
                            instructions: [
                                'Sit at preacher curl bench',
                                'Rest arms on angled pad',
                                'Curl weights up slowly',
                                'Squeeze biceps at the top',
                                'Lower weights with control'
                            ],
                            tips: 'This prevents cheating and ensures strict form'
                        }
                    ]
                }
            },
            day6: {
                bodyParts: ['Legs', 'Shoulders'],
                exercises: {
                    legs: [
                        {
                            name: 'Deadlifts',
                            sets: 3,
                            reps: '8-10',
                            rest: '120s',
                            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
                            instructions: [
                                'Stand with feet hip-width apart',
                                'Bend at hips and knees to lower weight',
                                'Keep back straight and chest up',
                                'Drive through heels to stand up',
                                'Keep weight close to body throughout'
                            ],
                            tips: 'Start with lighter weight to perfect form first'
                        },
                        {
                            name: 'Calf Raises',
                            sets: 3,
                            reps: '15-20',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop',
                            instructions: [
                                'Stand on edge of step or platform',
                                'Rise up onto toes as high as possible',
                                'Lower heels below step level',
                                'Feel stretch in calves',
                                'Repeat for full range of motion'
                            ],
                            tips: 'Hold dumbbells for added resistance'
                        }
                    ],
                    shoulders: [
                        {
                            name: 'Front Raises',
                            sets: 3,
                            reps: '10-12',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
                            instructions: [
                                'Hold dumbbells at your sides',
                                'Raise weights straight up in front',
                                'Lift to shoulder height',
                                'Lower weights slowly with control',
                                'Keep slight bend in elbows'
                            ],
                            tips: 'Use lighter weights and focus on front deltoid'
                        },
                        {
                            name: 'Rear Delt Flyes',
                            sets: 3,
                            reps: '12-15',
                            rest: '60s',
                            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=300&fit=crop',
                            instructions: [
                                'Bend forward at hips',
                                'Hold dumbbells with arms slightly bent',
                                'Raise weights out to sides',
                                'Squeeze shoulder blades together',
                                'Lower weights slowly'
                            ],
                            tips: 'This targets the often-neglected rear deltoids'
                        }
                    ]
                }
            },
            day7: {
                bodyParts: ['Rest Day'],
                exercises: {
                    rest: [
                        {
                            name: 'Active Recovery',
                            sets: 1,
                            reps: '30 min',
                            rest: 'N/A',
                            image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb3c5?w=400&h=300&fit=crop',
                            instructions: [
                                'Light walking or stretching',
                                'Foam rolling',
                                'Gentle yoga',
                                'Stay hydrated',
                                'Prepare for next week'
                            ],
                            tips: 'Rest is crucial for muscle recovery and growth'
                        }
                    ]
                }
            }
        }
        // Additional weeks and months would follow similar pattern...
    }
};

// Generate workout plan for current dates
function generateWorkoutPlan() {
    const plan = {};
    const today = new Date();
    
    // Generate 90 days of workouts starting from today
    for (let i = 0; i < 90; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const dateString = date.toISOString().split('T')[0];
        
        const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
        
        // 6-day workout split with 1 rest day
        if (dayOfWeek === 0) { // Sunday - Rest Day
            plan[dateString] = { 
                bodyParts: ['Rest Day'], 
                exercises: WORKOUT_PLAN.month1.week1.day7.exercises 
            };
        } else if (dayOfWeek === 1 || dayOfWeek === 4) { // Monday & Thursday - Chest + Triceps
            plan[dateString] = { 
                bodyParts: ['Chest', 'Triceps'], 
                exercises: WORKOUT_PLAN.month1.week1.day1.exercises 
            };
        } else if (dayOfWeek === 2 || dayOfWeek === 5) { // Tuesday & Friday - Back + Biceps
            plan[dateString] = { 
                bodyParts: ['Back', 'Biceps'], 
                exercises: WORKOUT_PLAN.month1.week1.day2.exercises 
            };
        } else if (dayOfWeek === 3 || dayOfWeek === 6) { // Wednesday & Saturday - Legs + Shoulders
            plan[dateString] = { 
                bodyParts: ['Legs', 'Shoulders'], 
                exercises: WORKOUT_PLAN.month1.week1.day3.exercises 
            };
        }
    }
    
    return plan;
}

// Simplified version for demo - in a real app, you'd have all 12 weeks
const SIMPLIFIED_WORKOUT_PLAN = generateWorkoutPlan();

// Export for use in main app
window.WORKOUT_DATA = SIMPLIFIED_WORKOUT_PLAN;
window.FULL_WORKOUT_PLAN = WORKOUT_PLAN;
