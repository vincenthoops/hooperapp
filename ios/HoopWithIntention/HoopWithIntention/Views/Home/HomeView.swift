import SwiftUI

struct HomeView: View {
    @Environment(AppStore.self) private var store

    var body: some View {
        VStack(spacing: 0) {
            HeaderBar()

            ScrollView {
                VStack(alignment: .leading, spacing: 28) {
                    greetingCard

                    if let workout = store.continueWorkout {
                        VStack(alignment: .leading, spacing: 12) {
                            SectionHeader(title: "Continue Your Journey") {
                                NavigationLink("See All", value: Route.list)
                                    .font(Theme.FontStyle.caption(14))
                                    .foregroundStyle(Theme.purpleLight)
                            }
                            NavigationLink(value: Route.detail(workout.id)) {
                                WorkoutCard(workout: workout)
                            }
                            .buttonStyle(.plain)
                        }
                    }

                    VStack(alignment: .leading, spacing: 12) {
                        SectionHeader(title: "Recent Activity")
                        VStack(spacing: 12) {
                            ForEach(store.recentActivity) { workout in
                                NavigationLink(value: Route.detail(workout.id)) {
                                    RecentActivityRow(workout: workout)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                }
                .padding(.horizontal, 20)
                .padding(.top, 12)
                .padding(.bottom, 140)
            }
        }
        .background(Theme.background.ignoresSafeArea())
        .navigationBarHidden(true)
    }

    private var greetingCard: some View {
        CardView {
            HStack(spacing: 16) {
                ZStack {
                    Circle()
                        .fill(Theme.purpleGradient)
                        .frame(width: 52, height: 52)
                    Image(systemName: "basketball.fill")
                        .foregroundStyle(.white)
                        .font(.system(size: 22))
                }
                VStack(alignment: .leading, spacing: 4) {
                    Text("Welcome back, \(store.profile.name)")
                        .font(Theme.FontStyle.header(20))
                        .foregroundStyle(Theme.textPrimary)
                    Text("Train with Purpose, Hoop with Intention")
                        .font(Theme.FontStyle.caption(13))
                        .foregroundStyle(Theme.textSecondary)
                }
                Spacer()
            }
        }
    }
}

private struct RecentActivityRow: View {
    let workout: Workout

    var body: some View {
        CardView(padding: 16) {
            HStack(spacing: 14) {
                ZStack {
                    Circle()
                        .fill(Color.white.opacity(0.08))
                        .frame(width: 40, height: 40)
                    Image(systemName: icon)
                        .foregroundStyle(Theme.purpleLight)
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text(workout.title)
                        .font(Theme.FontStyle.body(15))
                        .foregroundStyle(Theme.textPrimary)
                    Text(workout.status.rawValue)
                        .font(Theme.FontStyle.caption(12))
                        .foregroundStyle(Theme.textSecondary)
                }
                Spacer()
                Image(systemName: "chevron.right")
                    .foregroundStyle(Theme.textSecondary)
                    .font(.system(size: 13, weight: .semibold))
            }
        }
    }

    private var icon: String {
        switch workout.skillFocus {
        case .shooting: return "scope"
        case .ballhandling: return "figure.basketball"
        case .finishing: return "figure.cooldown"
        case .defense: return "shield.lefthalf.filled"
        case .conditioning: return "bolt.heart.fill"
        }
    }
}
