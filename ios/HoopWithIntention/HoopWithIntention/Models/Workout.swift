import Foundation

enum WorkoutStatus: String, Hashable {
    case completed = "Completed"
    case inProgress = "In Progress"
    case notStarted = "Not Started"
}

struct Workout: Identifiable, Codable, Hashable {
    let id: UUID
    var title: String
    var description: String
    var durationRange: String // "45-60 min"
    var position: String // "PG"
    var difficulty: Difficulty
    var skillFocus: SkillFocus
    var drills: [Drill]
    var isCompleted: Bool
    var coinReward: Int
    var createdAt: Date

    enum Difficulty: String, Codable, CaseIterable, Identifiable, Hashable {
        case beginner = "Beginner"
        case intermediate = "Intermediate"
        case advanced = "Advanced"

        var id: String { rawValue }

        var barCount: Int {
            switch self {
            case .beginner: return 1
            case .intermediate: return 2
            case .advanced: return 3
            }
        }
    }

    enum SkillFocus: String, Codable, CaseIterable, Identifiable, Hashable {
        case shooting = "Shooting"
        case ballhandling = "Ballhandling"
        case finishing = "Finishing"
        case defense = "Defense"
        case conditioning = "Conditioning"

        var id: String { rawValue }
    }

    var status: WorkoutStatus {
        if isCompleted { return .completed }
        if drills.contains(where: { $0.isCompleted }) { return .inProgress }
        return .notStarted
    }

    var progress: Double {
        guard !drills.isEmpty else { return 0 }
        return Double(drills.filter(\.isCompleted).count) / Double(drills.count)
    }
}

struct Drill: Identifiable, Codable, Hashable {
    let id: UUID
    var name: String
    var instructions: String
    var targetReps: Int?
    var targetDuration: TimeInterval?
    var isCompleted: Bool
}
