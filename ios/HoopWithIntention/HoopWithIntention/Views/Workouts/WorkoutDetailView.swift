import SwiftUI

struct WorkoutDetailView: View {
    @Environment(AppStore.self) private var store
    let workoutID: UUID

    @State private var activeTimerDrillID: UUID?
    @State private var timeRemaining: TimeInterval = 0
    @State private var timer: Timer?
    @State private var showCoinReward = false

    private var workout: Workout? {
        store.workouts.first(where: { $0.id == workoutID })
    }

    var body: some View {
        ScrollView {
            if let workout {
                VStack(alignment: .leading, spacing: 20) {
                    header(for: workout)

                    VStack(spacing: 14) {
                        ForEach(workout.drills) { drill in
                            drillRow(drill, workoutID: workout.id)
                        }
                    }
                }
                .padding(20)
                .padding(.bottom, 60)
            } else {
                Text("Workout not found")
                    .foregroundStyle(Theme.textSecondary)
                    .padding()
            }
        }
        .background(Theme.background.ignoresSafeArea())
        .navigationTitle(workout?.title ?? "Workout")
        .navigationBarTitleDisplayMode(.inline)
        .overlay {
            if showCoinReward, let workout {
                CoinRewardOverlay(amount: workout.coinReward) {
                    showCoinReward = false
                }
            }
        }
        .onDisappear { timer?.invalidate() }
    }

    private func header(for workout: Workout) -> some View {
        CardView {
            VStack(alignment: .leading, spacing: 12) {
                HStack {
                    StatusPill(status: workout.status)
                    Spacer()
                    Label("+\(workout.coinReward)", systemImage: "circlebadge.fill")
                        .font(Theme.FontStyle.caption(13))
                        .foregroundStyle(Theme.purpleLight)
                }
                Text(workout.description)
                    .font(Theme.FontStyle.caption(14))
                    .foregroundStyle(Theme.textSecondary)

                ProgressView(value: workout.progress)
                    .tint(Theme.purpleLight)
            }
        }
    }

    private func drillRow(_ drill: Drill, workoutID: UUID) -> some View {
        CardView(padding: 16) {
            VStack(alignment: .leading, spacing: 12) {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(drill.name)
                            .font(Theme.FontStyle.body(16))
                            .foregroundStyle(Theme.textPrimary)
                        Text(drill.instructions)
                            .font(Theme.FontStyle.caption(13))
                            .foregroundStyle(Theme.textSecondary)
                    }
                    Spacer()
                    Button {
                        store.toggleDrillCompletion(workoutID: workoutID, drillID: drill.id)
                        if let updated = store.workouts.first(where: { $0.id == workoutID }), updated.isCompleted {
                            showCoinReward = true
                        }
                    } label: {
                        Image(systemName: drill.isCompleted ? "checkmark.circle.fill" : "circle")
                            .font(.system(size: 26))
                            .foregroundStyle(drill.isCompleted ? AnyShapeStyle(Theme.purpleGradient) : AnyShapeStyle(Theme.textSecondary))
                    }
                    .buttonStyle(.plain)
                }

                HStack(spacing: 12) {
                    if let reps = drill.targetReps {
                        metaChip("\(reps) reps", icon: "repeat")
                    }
                    if let duration = drill.targetDuration {
                        metaChip(formatted(duration), icon: "timer")
                        Button {
                            startTimer(drillID: drill.id, duration: duration)
                        } label: {
                            Text(activeTimerDrillID == drill.id ? formatted(timeRemaining) : "Start Timer")
                                .font(Theme.FontStyle.caption(12))
                                .fontWeight(.semibold)
                                .foregroundStyle(.white)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 6)
                                .background(Theme.purpleGradient)
                                .clipShape(Capsule())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    private func metaChip(_ text: String, icon: String) -> some View {
        Label(text, systemImage: icon)
            .font(Theme.FontStyle.caption(12))
            .foregroundStyle(Theme.textSecondary)
    }

    private func formatted(_ interval: TimeInterval) -> String {
        let minutes = Int(interval) / 60
        let seconds = Int(interval) % 60
        return String(format: "%d:%02d", minutes, seconds)
    }

    private func startTimer(drillID: UUID, duration: TimeInterval) {
        timer?.invalidate()
        activeTimerDrillID = drillID
        timeRemaining = duration
        timer = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { scheduledTimer in
            if timeRemaining > 0 {
                timeRemaining -= 1
            } else {
                scheduledTimer.invalidate()
                activeTimerDrillID = nil
            }
        }
    }
}

private struct CoinRewardOverlay: View {
    let amount: Int
    var onDismiss: () -> Void
    @State private var scale: CGFloat = 0.6

    var body: some View {
        ZStack {
            Color.black.opacity(0.6).ignoresSafeArea()
            CardView {
                VStack(spacing: 16) {
                    ZStack {
                        Circle()
                            .fill(Theme.purpleGradient)
                            .frame(width: 90, height: 90)
                        Image(systemName: "circlebadge.fill")
                            .font(.system(size: 36))
                            .foregroundStyle(.white)
                    }
                    Text("Workout Complete!")
                        .font(Theme.FontStyle.header(20))
                        .foregroundStyle(Theme.textPrimary)
                    Text("+\(amount) coins earned")
                        .font(Theme.FontStyle.body(15))
                        .foregroundStyle(Theme.purpleLight)
                    PrimaryButton(title: "Nice!") {
                        onDismiss()
                    }
                }
            }
            .padding(40)
            .scaleEffect(scale)
        }
        .onAppear {
            withAnimation(.spring(response: 0.45, dampingFraction: 0.65)) {
                scale = 1.0
            }
        }
    }
}
