import SwiftUI

struct SkillRatingBar: View {
    let label: String
    let value: Double

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(label)
                    .font(Theme.FontStyle.body(14))
                    .foregroundStyle(Theme.textPrimary)
                Spacer()
                Text("\(Int(value * 100))%")
                    .font(Theme.FontStyle.caption(13))
                    .foregroundStyle(Theme.textSecondary)
            }
            GeometryReader { proxy in
                ZStack(alignment: .leading) {
                    Capsule().fill(Color.white.opacity(0.08))
                    Capsule()
                        .fill(Theme.purpleGradient)
                        .frame(width: proxy.size.width * value)
                }
            }
            .frame(height: 10)
        }
    }
}
