import Foundation

enum MockData {
    static let profile = UserProfile(
        name: "Jordan",
        position: "PG",
        coinBalance: 240,
        equippedItemIDs: [],
        ownedItemIDs: [],
        completedWorkoutIDs: [],
        currentStreak: 3,
        totalCoinsEarned: 240
    )

    static let workouts: [Workout] = [
        Workout(
            id: UUID(),
            title: "Off-Hand Finishing Package",
            description: "Sharpen your weak-hand touch around the rim with layup progressions and contact finishes.",
            durationRange: "45-60 min",
            position: "PG",
            difficulty: .intermediate,
            skillFocus: .finishing,
            drills: [
                Drill(id: UUID(), name: "Weak-Hand Mikan Drill", instructions: "Alternate finishing off the backboard using only your off hand.", targetReps: 20, targetDuration: nil, isCompleted: true),
                Drill(id: UUID(), name: "Off-Hand Layup Series", instructions: "Attack the rim from both wings finishing exclusively with your off hand.", targetReps: 15, targetDuration: nil, isCompleted: false),
                Drill(id: UUID(), name: "Contact Finish Reps", instructions: "Finish through a pad or chair, absorbing contact with your off hand.", targetReps: 12, targetDuration: nil, isCompleted: false)
            ],
            isCompleted: false,
            coinReward: 45,
            createdAt: Date().addingTimeInterval(-3600 * 6)
        ),
        Workout(
            id: UUID(),
            title: "Mid-Range Release Tune-Up",
            description: "Rebuild a consistent release point with form shooting and one-dribble pull-ups.",
            durationRange: "30-45 min",
            position: "PG",
            difficulty: .beginner,
            skillFocus: .shooting,
            drills: [
                Drill(id: UUID(), name: "Form Shooting Close Range", instructions: "Shoot from 5 feet focusing on a consistent release point every rep.", targetReps: 25, targetDuration: nil, isCompleted: true),
                Drill(id: UUID(), name: "One-Dribble Pull-Up", instructions: "Catch, take one dribble, and rise into a mid-range jumper.", targetReps: 20, targetDuration: nil, isCompleted: true),
                Drill(id: UUID(), name: "Elbow Jumpers", instructions: "Shoot from both elbows, holding your follow-through.", targetReps: 20, targetDuration: nil, isCompleted: true)
            ],
            isCompleted: true,
            coinReward: 35,
            createdAt: Date().addingTimeInterval(-3600 * 30)
        ),
        Workout(
            id: UUID(),
            title: "Ball Pressure Survival",
            description: "Improve handle security and decision-making against tight on-ball defense.",
            durationRange: "40 min",
            position: "PG",
            difficulty: .advanced,
            skillFocus: .ballhandling,
            drills: [
                Drill(id: UUID(), name: "Two-Ball Dribbling", instructions: "Dribble two balls simultaneously in a stationary stance for control.", targetReps: nil, targetDuration: 120, isCompleted: false),
                Drill(id: UUID(), name: "Pressure Relief Dribble Moves", instructions: "Practice hesitation, crossover, and spin move combos vs. a defender.", targetReps: 10, targetDuration: nil, isCompleted: false),
                Drill(id: UUID(), name: "Live Ball Pressure 1v1", instructions: "Full-speed 1v1 possessions starting under ball pressure.", targetReps: 8, targetDuration: nil, isCompleted: false)
            ],
            isCompleted: false,
            coinReward: 50,
            createdAt: Date().addingTimeInterval(-3600 * 72)
        )
    ]

    static let shopCatalog: [AvatarItem] = [
        AvatarItem(id: UUID(), name: "Home Purple Jersey", category: .jersey, price: 60, imageAssetName: "jersey_home", tintHex: "7B4FE0"),
        AvatarItem(id: UUID(), name: "Away White Jersey", category: .jersey, price: 60, imageAssetName: "jersey_away", tintHex: "E5E5EA"),
        AvatarItem(id: UUID(), name: "Lavender Fade Jersey", category: .jersey, price: 90, imageAssetName: "jersey_fade", tintHex: "C9A6F5"),
        AvatarItem(id: UUID(), name: "Court Runners", category: .shoes, price: 45, imageAssetName: "shoes_court", tintHex: "9B9BA1"),
        AvatarItem(id: UUID(), name: "Purple Grip High-Tops", category: .shoes, price: 75, imageAssetName: "shoes_hightop", tintHex: "7B4FE0"),
        AvatarItem(id: UUID(), name: "Glow Sole Sneakers", category: .shoes, price: 110, imageAssetName: "shoes_glow", tintHex: "C9A6F5"),
        AvatarItem(id: UUID(), name: "Shooting Headband", category: .accessory, price: 25, imageAssetName: "acc_headband", tintHex: "7B4FE0"),
        AvatarItem(id: UUID(), name: "Wristbands", category: .accessory, price: 20, imageAssetName: "acc_wristbands", tintHex: "C9A6F5"),
        AvatarItem(id: UUID(), name: "Compression Sleeve", category: .accessory, price: 30, imageAssetName: "acc_sleeve", tintHex: "9B9BA1"),
        AvatarItem(id: UUID(), name: "Gym Backdrop", category: .background, price: 40, imageAssetName: "bg_gym", tintHex: "1C1C1E"),
        AvatarItem(id: UUID(), name: "Outdoor Court", category: .background, price: 40, imageAssetName: "bg_outdoor", tintHex: "0A0A0A"),
        AvatarItem(id: UUID(), name: "Purple Arena Lights", category: .background, price: 80, imageAssetName: "bg_arena", tintHex: "7B4FE0")
    ]

    static let fallbackAnalysis = FilmAnalysis(
        id: UUID(),
        date: Date(),
        strengths: ["Consistent shooting form on catch-and-shoot jumpers"],
        weaknesses: ["Weak off-hand finishing at the rim"],
        skillRatings: [
            Workout.SkillFocus.shooting.rawValue: 0.6,
            Workout.SkillFocus.ballhandling.rawValue: 0.5,
            Workout.SkillFocus.finishing.rawValue: 0.4,
            Workout.SkillFocus.defense.rawValue: 0.55,
            Workout.SkillFocus.conditioning.rawValue: 0.65
        ],
        recommendedWorkoutIDs: []
    )
}

/// Turns an AI film analysis into a concrete, prescribed workout.
/// A real backend would likely return the workout directly; this keeps
/// the "prescribe drills for this skill gap" logic local for the demo.
enum DrillBank {
    private struct Template {
        let keyword: String
        let workoutTitle: String
        let description: String
        let focus: Workout.SkillFocus
        let drills: [(name: String, instructions: String, reps: Int?, duration: TimeInterval?)]
    }

    private static let templates: [Template] = [
        Template(
            keyword: "off-hand",
            workoutTitle: "Off-Hand Finishing Fix",
            description: "AI-generated plan targeting the weak off-hand finishing detected in your film.",
            focus: .finishing,
            drills: [
                ("Weak-Hand Mikan Drill", "Alternate finishing off the backboard using only your off hand.", 20, nil),
                ("Off-Hand Layup Series", "Attack from both wings, finishing exclusively with your off hand.", 15, nil),
                ("Reverse Lay-In Reps", "Finish reverse layups off your off hand on both sides of the rim.", 12, nil)
            ]
        ),
        Template(
            keyword: "mid-range",
            workoutTitle: "Mid-Range Release Rebuild",
            description: "AI-generated plan to smooth out an inconsistent mid-range release point.",
            focus: .shooting,
            drills: [
                ("Form Shooting Close Range", "Shoot from 5 feet, freezing your follow-through each rep.", 25, nil),
                ("One-Dribble Pull-Up", "Catch, take one dribble, rise into a mid-range jumper.", 20, nil),
                ("Elbow Jumpers", "Shoot from both elbows holding a full follow-through.", 20, nil)
            ]
        ),
        Template(
            keyword: "screens",
            workoutTitle: "Screen Navigation Sharpener",
            description: "AI-generated plan to improve fighting through screens on defense.",
            focus: .defense,
            drills: [
                ("Chair Screen Navigation", "Slide through a chair-simulated screen staying attached to your man.", nil, 90),
                ("Over/Under Reps", "Practice going over and under screens on cue.", 16, nil),
                ("Closeout & Recover", "Closeout, recover through a screen, and contest the shot.", 12, nil)
            ]
        ),
        Template(
            keyword: "turnovers",
            workoutTitle: "Ball Pressure Survival",
            description: "AI-generated plan to protect the ball against pressure and cut down turnovers.",
            focus: .ballhandling,
            drills: [
                ("Two-Ball Dribbling", "Dribble two balls simultaneously in a stationary stance.", nil, 120),
                ("Pressure Relief Moves", "Hesitation, crossover, and spin move combos vs. a defender.", 10, nil),
                ("Live Ball Pressure 1v1", "Full-speed 1v1 possessions starting under ball pressure.", 8, nil)
            ]
        ),
        Template(
            keyword: "closeout",
            workoutTitle: "Closeout Recovery Speed",
            description: "AI-generated plan to speed up defensive closeout recovery.",
            focus: .defense,
            drills: [
                ("Shuffle Closeouts", "Sprint closeout, then shuffle laterally for 3 slides.", 10, nil),
                ("Scramble Recovery", "React to a live pass and recover to contest.", 10, nil),
                ("4-Corner Closeout Circuit", "Rotate through 4 stations closing out under fatigue.", nil, 180)
            ]
        )
    ]

    private static let genericDrills: [(name: String, instructions: String, reps: Int?, duration: TimeInterval?)] = [
        ("Ball Handling Warm-Up", "Two-ball stationary dribbling series to open up the session.", nil, 180),
        ("Game-Speed Shooting", "Catch-and-shoot reps moving around the perimeter at game speed.", 20, nil),
        ("Finishing Combo Series", "Combine a dribble move into a finish at the rim.", 15, nil)
    ]

    static func generateWorkout(from analysis: FilmAnalysis) -> Workout {
        let weaknessText = analysis.weaknesses.joined(separator: " ").lowercased()
        let matched = templates.first { weaknessText.contains($0.keyword) }

        let title = matched?.workoutTitle ?? "AI Recommended Workout"
        let description = matched?.description ?? "AI-generated plan based on your latest film breakdown."
        let focus = matched?.focus ?? .shooting
        let templateDrills = matched?.drills ?? genericDrills

        let drills = templateDrills.map {
            Drill(id: UUID(), name: $0.name, instructions: $0.instructions, targetReps: $0.reps, targetDuration: $0.duration, isCompleted: false)
        }

        return Workout(
            id: UUID(),
            title: title,
            description: description,
            durationRange: "30-45 min",
            position: "PG",
            difficulty: .intermediate,
            skillFocus: focus,
            drills: drills,
            isCompleted: false,
            coinReward: 40,
            createdAt: Date()
        )
    }
}
