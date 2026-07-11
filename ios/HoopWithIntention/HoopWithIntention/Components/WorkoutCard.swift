import SwiftUI

struct WorkoutCard: View {
    let workout: Workout

    var body: some View {
        CardView {
            VStack(alignment: .leading, spacing: 14) {
                HStack {
                    StatusPill(status: workout.status)
                    Spacer()
                    if workout.status == .completed {
                        Image(systemName: "checkmark.circle.fill")
                            .foregroundStyle(Theme.purpleGradient)
                            .font(.system(size: 20))
                    }
                }

                Text(workout.title)
                    .font(Theme.FontStyle.header(19))
                    .foregroundStyle(Theme.textPrimary)

                Text(workout.description)
                    .font(Theme.FontStyle.caption(14))
                    .foregroundStyle(Theme.textSecondary)
                    .lineLimit(2)

                HStack(spacing: 16) {
                    Label(workout.durationRange, systemImage: "clock")
                    Label(workout.position, systemImage: "figure.basketball")
                    HStack(spacing: 3) {
                        Image(systemName: "chart.bar.fill")
                        Text(workout.difficulty.rawValue)
                    }
                }
                .font(Theme.FontStyle.caption(12))
                .foregroundStyle(Theme.textSecondary)
            }
        }
    }
}
