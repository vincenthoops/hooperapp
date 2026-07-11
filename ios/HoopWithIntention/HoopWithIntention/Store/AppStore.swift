import Foundation
import Observation

/// Single source of truth for the app, injected into the environment.
/// Backed by UserDefaults today; swap `PersistenceStore` for SwiftData
/// or a networked store later without touching the views.
@Observable
final class AppStore {
    var profile: UserProfile
    var workouts: [Workout]
    var filmAnalyses: [FilmAnalysis]
    let shopCatalog: [AvatarItem]

    private let analysisService: FilmAnalysisService
    private let persistence = PersistenceStore()

    init(analysisService: FilmAnalysisService = MockFilmAnalysisService()) {
        self.analysisService = analysisService
        self.shopCatalog = MockData.shopCatalog

        if let saved = persistence.load() {
            profile = saved.profile
            workouts = saved.workouts
            filmAnalyses = saved.filmAnalyses
        } else {
            profile = MockData.profile
            workouts = MockData.workouts
            filmAnalyses = []
        }
    }

    private func save() {
        persistence.save(PersistedState(profile: profile, workouts: workouts, filmAnalyses: filmAnalyses))
    }

    // MARK: - Workouts / Drills

    var continueWorkout: Workout? {
        workouts.first(where: { $0.status == .inProgress }) ?? workouts.first(where: { $0.status == .notStarted })
    }

    var recentActivity: [Workout] {
        workouts
            .filter { $0.status != .notStarted }
            .sorted { $0.createdAt > $1.createdAt }
    }

    func toggleDrillCompletion(workoutID: UUID, drillID: UUID) {
        guard let workoutIndex = workouts.firstIndex(where: { $0.id == workoutID }),
              let drillIndex = workouts[workoutIndex].drills.firstIndex(where: { $0.id == drillID }) else { return }

        workouts[workoutIndex].drills[drillIndex].isCompleted.toggle()

        let allDone = workouts[workoutIndex].drills.allSatisfy(\.isCompleted)
        if allDone && !workouts[workoutIndex].isCompleted {
            workouts[workoutIndex].isCompleted = true
            awardCoins(workouts[workoutIndex].coinReward, workoutID: workoutID)
        } else if !allDone {
            workouts[workoutIndex].isCompleted = false
        }
        save()
    }

    private func awardCoins(_ amount: Int, workoutID: UUID) {
        profile.coinBalance += amount
        profile.totalCoinsEarned += amount
        profile.completedWorkoutIDs.insert(workoutID)
        profile.currentStreak += 1
        save()
    }

    // MARK: - Film analysis

    func submitFilm(url: URL?, focus: Workout.SkillFocus?) async -> (FilmAnalysis, Workout) {
        let analysis = (try? await analysisService.analyzeFilm(at: url, focus: focus)) ?? MockData.fallbackAnalysis
        let workout = DrillBank.generateWorkout(from: analysis)

        var finalAnalysis = analysis
        finalAnalysis.recommendedWorkoutIDs = [workout.id]

        filmAnalyses.insert(finalAnalysis, at: 0)
        workouts.insert(workout, at: 0)
        save()

        return (finalAnalysis, workout)
    }

    // MARK: - Avatar shop

    func purchase(item: AvatarItem) {
        guard !profile.ownedItemIDs.contains(item.id), profile.coinBalance >= item.price else { return }
        profile.coinBalance -= item.price
        profile.ownedItemIDs.insert(item.id)
        save()
    }

    func equip(item: AvatarItem) {
        guard profile.ownedItemIDs.contains(item.id) else { return }
        profile.equippedItemIDs = profile.equippedItemIDs.filter { id in
            shopCatalog.first(where: { $0.id == id })?.category != item.category
        }
        profile.equippedItemIDs.insert(item.id)
        save()
    }

    func isEquipped(_ item: AvatarItem) -> Bool {
        profile.equippedItemIDs.contains(item.id)
    }

    func equippedItem(in category: AvatarItem.Category) -> AvatarItem? {
        shopCatalog.first { $0.category == category && profile.equippedItemIDs.contains($0.id) }
    }
}
