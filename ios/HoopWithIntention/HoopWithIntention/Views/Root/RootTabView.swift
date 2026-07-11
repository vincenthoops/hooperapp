import SwiftUI

struct RootTabView: View {
    @State private var selectedTab: AppTab = .workouts
    @State private var showFilmSubmission = false

    var body: some View {
        ZStack(alignment: .bottom) {
            Theme.background.ignoresSafeArea()

            Group {
                switch selectedTab {
                case .workouts:
                    NavigationStack {
                        HomeView()
                            .navigationDestination(for: Route.self) { route in
                                switch route {
                                case .list:
                                    WorkoutsListView()
                                case .detail(let id):
                                    WorkoutDetailView(workoutID: id)
                                }
                            }
                    }
                case .profile:
                    NavigationStack {
                        ProfileView()
                    }
                }
            }

            FloatingTabBar(selectedTab: $selectedTab) {
                showFilmSubmission = true
            }
            .padding(.bottom, 8)
        }
        .fullScreenCover(isPresented: $showFilmSubmission) {
            FilmSubmissionView()
        }
    }
}
