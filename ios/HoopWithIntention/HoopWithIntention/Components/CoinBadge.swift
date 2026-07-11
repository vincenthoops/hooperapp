import SwiftUI

struct CoinBadge: View {
    let amount: Int

    var body: some View {
        HStack(spacing: 6) {
            Image(systemName: "circlebadge.fill")
                .foregroundStyle(Theme.purpleGradient)
            Text("\(amount)")
                .font(Theme.FontStyle.header(16))
                .foregroundStyle(Theme.textPrimary)
        }
        .padding(.horizontal, 14)
        .padding(.vertical, 8)
        .background(Color.white.opacity(0.06))
        .clipShape(Capsule())
    }
}
