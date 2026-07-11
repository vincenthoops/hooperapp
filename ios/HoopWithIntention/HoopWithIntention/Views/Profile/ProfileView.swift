import SwiftUI

struct ProfileView: View {
    @Environment(AppStore.self) private var store

    var body: some View {
        VStack(spacing: 0) {
            HeaderBar()

            ScrollView {
                VStack(spacing: 20) {
                    CardView {
                        VStack(spacing: 12) {
                            ZStack {
                                Circle().fill(Theme.purpleGradient).frame(width: 84, height: 84)
                                Image(systemName: "person.fill")
                                    .font(.system(size: 36))
                                    .foregroundStyle(.white)
                            }
                            Text(store.profile.name)
                                .font(Theme.FontStyle.header(22))
                                .foregroundStyle(Theme.textPrimary)
                            Text(store.profile.position)
                                .font(Theme.FontStyle.caption(13))
                                .foregroundStyle(Theme.textSecondary)
                        }
                        .frame(maxWidth: .infinity)
                    }

                    HStack(spacing: 14) {
                        statCard(title: "Completed", value: "\(store.profile.completedWorkoutIDs.count)")
                        statCard(title: "Streak", value: "\(store.profile.currentStreak)")
                        statCard(title: "Coins Earned", value: "\(store.profile.totalCoinsEarned)")
                    }

                    NavigationLink {
                        AvatarShopView()
                    } label: {
                        CardView(padding: 18) {
                            HStack {
                                ZStack {
                                    Circle().fill(Theme.purpleGradient).frame(width: 44, height: 44)
                                    Image(systemName: "bag.fill").foregroundStyle(.white)
                                }
                                VStack(alignment: .leading, spacing: 3) {
                                    Text("Avatar Shop")
                                        .font(Theme.FontStyle.body(16))
                                        .foregroundStyle(Theme.textPrimary)
                                    Text("Customize your player with coins")
                                        .font(Theme.FontStyle.caption(12))
                                        .foregroundStyle(Theme.textSecondary)
                                }
                                Spacer()
                                CoinBadge(amount: store.profile.coinBalance)
                            }
                        }
                    }
                    .buttonStyle(.plain)
                }
                .padding(20)
                .padding(.bottom, 140)
            }
        }
        .background(Theme.background.ignoresSafeArea())
        .navigationBarHidden(true)
    }

    private func statCard(title: String, value: String) -> some View {
        CardView(padding: 14) {
            VStack(spacing: 6) {
                Text(value)
                    .font(Theme.FontStyle.header(20))
                    .foregroundStyle(Theme.textPrimary)
                Text(title)
                    .font(Theme.FontStyle.caption(11))
                    .foregroundStyle(Theme.textSecondary)
            }
            .frame(maxWidth: .infinity)
        }
    }
}
