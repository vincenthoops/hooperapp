import SwiftUI

struct AvatarPreview: View {
    let equipped: [AvatarItem.Category: AvatarItem]

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: Theme.cardCornerRadius, style: .continuous)
                .fill(backgroundColor)

            VStack(spacing: 8) {
                ZStack {
                    Circle()
                        .fill(Color.white.opacity(0.12))
                        .frame(width: 64, height: 64)
                    Image(systemName: "figure.basketball")
                        .font(.system(size: 30))
                        .foregroundStyle(.white)
                }

                RoundedRectangle(cornerRadius: 14)
                    .fill(jerseyColor)
                    .frame(width: 90, height: 70)
                    .overlay(
                        Image(systemName: "tshirt.fill")
                            .foregroundStyle(.white.opacity(0.8))
                    )

                HStack(spacing: 16) {
                    RoundedRectangle(cornerRadius: 8)
                        .fill(shoesColor)
                        .frame(width: 32, height: 18)
                    RoundedRectangle(cornerRadius: 8)
                        .fill(shoesColor)
                        .frame(width: 32, height: 18)
                }

                if let accessory = equipped[.accessory] {
                    Label(accessory.name, systemImage: "sparkles")
                        .font(Theme.FontStyle.caption(11))
                        .foregroundStyle(Theme.purpleLight)
                }
            }
            .padding(24)
        }
        .frame(height: 220)
    }

    private var backgroundColor: Color {
        equipped[.background].map { Color(hex: $0.tintHex) } ?? Theme.card
    }

    private var jerseyColor: Color {
        equipped[.jersey].map { Color(hex: $0.tintHex) } ?? Theme.purpleDeep
    }

    private var shoesColor: Color {
        equipped[.shoes].map { Color(hex: $0.tintHex) } ?? Theme.textSecondary
    }
}
