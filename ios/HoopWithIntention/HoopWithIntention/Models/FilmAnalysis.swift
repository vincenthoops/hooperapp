import Foundation

struct FilmAnalysis: Identifiable, Codable, Hashable {
    let id: UUID
    var date: Date
    var strengths: [String]
    var weaknesses: [String]
    var skillRatings: [String: Double] // e.g. ["Shooting": 0.7, "Ballhandling": 0.4]
    var recommendedWorkoutIDs: [UUID]

    var skillRatingsSorted: [(key: String, value: Double)] {
        skillRatings.sorted { $0.key < $1.key }
    }
}
