import SwiftUI

struct AnalysisResultsView: View {
    let analysis: FilmAnalysis
    let workout: Workout
    var onDone: () -> Void

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                CardView {
                    VStack(alignment: .leading, spacing: 10) {
                        Label("Strengths", systemImage: "checkmark.seal.fill")
                            .font(Theme.FontStyle.header(17))
                            .foregroundStyle(Theme.statusGreen)
                        ForEach(analysis.strengths, id: \.self) { item in
                            bulletRow(item)
                        }
                    }
                }

                CardView {
                    VStack(alignment: .leading, spacing: 10) {
                        Label("Weaknesses", systemImage: "exclamationmark.triangle.fill")
                            .font(Theme.FontStyle.header(17))
                            .foregroundStyle(Theme.purpleLight)
                        ForEach(analysis.weaknesses, id: \.self) { item in
                            bulletRow(item)
                        }
                    }
                }

                CardView {
                    VStack(alignment: .leading, spacing: 14) {
                        Text("Skill Ratings")
                            .font(Theme.FontStyle.header(17))
                            .foregroundStyle(Theme.textPrimary)
                        ForEach(analysis.skillRatingsSorted, id: \.key) { rating in
                            SkillRatingBar(label: rating.key, value: rating.value)
                        }
                    }
                }

                VStack(alignment: .leading, spacing: 14) {
                    Text("Recommended Workout")
                        .font(Theme.FontStyle.header(17))
                        .foregroundStyle(Theme.textPrimary)
                    WorkoutCard(workout: workout)
                }

                PrimaryButton(title: "Done") {
                    onDone()
                }
            }
            .padding(20)
            .padding(.bottom, 40)
        }
        .background(Theme.background.ignoresSafeArea())
    }

    private func bulletRow(_ text: String) -> some View {
        HStack(alignment: .top, spacing: 8) {
            Circle().fill(Theme.textSecondary).frame(width: 5, height: 5).padding(.top, 7)
            Text(text)
                .font(Theme.FontStyle.caption(14))
                .foregroundStyle(Theme.textSecondary)
        }
    }
}
