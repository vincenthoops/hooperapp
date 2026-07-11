import SwiftUI

struct StatusPill: View {
    let status: WorkoutStatus

    var body: some View {
        Text(status.rawValue)
            .font(Theme.FontStyle.caption(12))
            .fontWeight(.semibold)
            .foregroundStyle(textColor)
            .padding(.horizontal, 12)
            .padding(.vertical, 6)
            .background(background)
            .clipShape(Capsule())
    }

    private var textColor: Color {
        switch status {
        case .completed, .inProgress: return .white
        case .notStarted: return Theme.textSecondary
        }
    }

    @ViewBuilder
    private var background: some View {
        switch status {
        case .completed:
            Capsule().fill(Theme.statusGreen)
        case .inProgress:
            Capsule().fill(Theme.purpleGradient)
        case .notStarted:
            Capsule().fill(Color.white.opacity(0.08))
        }
    }
}
