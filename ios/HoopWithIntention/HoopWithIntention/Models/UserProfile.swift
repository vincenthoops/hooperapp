import Foundation

struct UserProfile: Codable {
    var name: String
    var position: String
    var coinBalance: Int
    var equippedItemIDs: Set<UUID>
    var ownedItemIDs: Set<UUID>
    var completedWorkoutIDs: Set<UUID>
    var currentStreak: Int
    var totalCoinsEarned: Int
}
