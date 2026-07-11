import SwiftUI

struct WorkoutsListView: View {
    @Environment(AppStore.self) private var store
    @State private var statusFilter: StatusFilter = .all
    @State private var focusFilter: Workout.SkillFocus?

    enum StatusFilter: String, CaseIterable, Identifiable, Equatable {
        case all = "All"
        case completed = "Completed"
        case inProgress = "In Progress"
        case notStarted = "Not Started"

        var id: String { rawValue }
    }

    private var filteredWorkouts: [Workout] {
        store.workouts.filter { workout in
            let statusMatches: Bool
            switch statusFilter {
            case .all: statusMatches = true
            case .completed: statusMatches = workout.status == .completed
            case .inProgress: statusMatches = workout.status == .inProgress
            case .notStarted: statusMatches = workout.status == .notStarted
            }
            let focusMatches = focusFilter == nil || focusFilter == workout.skillFocus
            return statusMatches && focusMatches
        }
    }

    var body: some View {
        VStack(spacing: 0) {
            HeaderBar()

            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    Text("Workouts")
                        .font(Theme.FontStyle.header(26))
                        .foregroundStyle(Theme.textPrimary)

                    filterRow

                    VStack(spacing: 14) {
                        ForEach(filteredWorkouts) { workout in
                            NavigationLink(value: Route.detail(workout.id)) {
                                WorkoutCard(workout: workout)
                            }
                            .buttonStyle(.plain)
                        }

                        if filteredWorkouts.isEmpty {
                            Text("No workouts match these filters yet.")
                                .font(Theme.FontStyle.caption(14))
                                .foregroundStyle(Theme.textSecondary)
                                .padding(.top, 20)
                        }
                    }
                }
                .padding(.horizontal, 20)
                .padding(.top, 8)
                .padding(.bottom, 140)
            }
        }
        .background(Theme.background.ignoresSafeArea())
        .navigationBarHidden(true)
    }

    private var filterRow: some View {
        VStack(alignment: .leading, spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(StatusFilter.allCases) { filter in
                        filterChip(title: filter.rawValue, isSelected: statusFilter == filter) {
                            statusFilter = filter
                        }
                    }
                }
            }
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    filterChip(title: "All Skills", isSelected: focusFilter == nil) {
                        focusFilter = nil
                    }
                    ForEach(Workout.SkillFocus.allCases) { focus in
                        filterChip(title: focus.rawValue, isSelected: focusFilter == focus) {
                            focusFilter = focus
                        }
                    }
                }
            }
        }
    }

    private func filterChip(title: String, isSelected: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title)
                .font(Theme.FontStyle.caption(13))
                .foregroundStyle(isSelected ? .white : Theme.textSecondary)
                .padding(.horizontal, 14)
                .padding(.vertical, 8)
                .background(isSelected ? AnyShapeStyle(Theme.purpleGradient) : AnyShapeStyle(Color.white.opacity(0.06)))
                .clipShape(Capsule())
        }
        .buttonStyle(.plain)
    }
}
