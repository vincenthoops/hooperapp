import Foundation

/// Anything that can turn a piece of submitted film into a `FilmAnalysis`.
///
/// `MockFilmAnalysisService` below is a stand-in. Swap it for a type that
/// calls a real vision/video model endpoint (upload the clip, poll or await
/// a job result, decode the response into `FilmAnalysis`) without touching
/// any other part of the app — `AppStore` only depends on this protocol.
protocol FilmAnalysisService {
    func analyzeFilm(at url: URL?, focus: Workout.SkillFocus?) async throws -> FilmAnalysis
}

struct MockFilmAnalysisService: FilmAnalysisService {
    func analyzeFilm(at url: URL?, focus: Workout.SkillFocus?) async throws -> FilmAnalysis {
        try await Task.sleep(nanoseconds: 2_500_000_000)

        let allStrengths = [
            "Quick first step attacking closeouts",
            "Consistent shooting form on catch-and-shoot jumpers",
            "Strong on-ball defensive stance",
            "Good court vision finding open teammates",
            "Efficient footwork in the post"
        ]
        let allWeaknesses = [
            "Weak off-hand finishing at the rim",
            "Inconsistent mid-range release point",
            "Struggles fighting through screens on defense",
            "Turnovers under ball pressure",
            "Slow closeout recovery on defense"
        ]

        let strengths = Array(allStrengths.shuffled().prefix(3))
        let weaknesses = Array(allWeaknesses.shuffled().prefix(2))

        var ratings: [String: Double] = [
            Workout.SkillFocus.shooting.rawValue: Double.random(in: 0.4...0.9),
            Workout.SkillFocus.ballhandling.rawValue: Double.random(in: 0.3...0.85),
            Workout.SkillFocus.finishing.rawValue: Double.random(in: 0.3...0.8),
            Workout.SkillFocus.defense.rawValue: Double.random(in: 0.4...0.9),
            Workout.SkillFocus.conditioning.rawValue: Double.random(in: 0.5...0.95)
        ]

        if let focus {
            ratings[focus.rawValue] = Double.random(in: 0.2...0.5)
        }

        return FilmAnalysis(
            id: UUID(),
            date: Date(),
            strengths: strengths,
            weaknesses: weaknesses,
            skillRatings: ratings,
            recommendedWorkoutIDs: []
        )
    }
}
