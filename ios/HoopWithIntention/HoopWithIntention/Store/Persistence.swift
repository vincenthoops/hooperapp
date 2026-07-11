import Foundation

struct PersistedState: Codable {
    var profile: UserProfile
    var workouts: [Workout]
    var filmAnalyses: [FilmAnalysis]
}

/// Local persistence via UserDefaults. Swap the load/save internals for
/// SwiftData or a backend sync call later without changing `AppStore`'s API.
struct PersistenceStore {
    private let key = "com.hoopwithintention.state.v1"

    func load() -> PersistedState? {
        guard let data = UserDefaults.standard.data(forKey: key) else { return nil }
        return try? JSONDecoder().decode(PersistedState.self, from: data)
    }

    func save(_ state: PersistedState) {
        guard let data = try? JSONEncoder().encode(state) else { return }
        UserDefaults.standard.set(data, forKey: key)
    }
}
