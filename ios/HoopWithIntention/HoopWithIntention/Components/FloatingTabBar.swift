import SwiftUI

enum AppTab: Equatable {
    case workouts
    case profile
}

struct FloatingTabBar: View {
    @Binding var selectedTab: AppTab
    var onPlusTapped: () -> Void

    var body: some View {
        HStack {
            tabButton(tab: .workouts, systemImage: "bookmark.fill", label: "Workouts")
            Spacer()
            CircularIconButton(systemImage: "plus", size: 60, action: onPlusTapped)
                .offset(y: -18)
            Spacer()
            tabButton(tab: .profile, systemImage: "person.fill", label: "Profile")
        }
        .padding(.horizontal, 28)
        .padding(.top, 12)
        .padding(.bottom, 8)
        .background(
            RoundedRectangle(cornerRadius: 32, style: .continuous)
                .fill(Theme.card)
                .shadow(color: .black.opacity(0.5), radius: 16, x: 0, y: 8)
        )
        .padding(.horizontal, 24)
    }

    private func tabButton(tab: AppTab, systemImage: String, label: String) -> some View {
        Button {
            selectedTab = tab
        } label: {
            VStack(spacing: 4) {
                Image(systemName: systemImage)
                    .font(.system(size: 20))
                Text(label)
                    .font(Theme.FontStyle.caption(11))
            }
            .foregroundStyle(selectedTab == tab ? Theme.purpleLight : Theme.textSecondary)
            .frame(width: 64)
        }
        .buttonStyle(.plain)
    }
}
