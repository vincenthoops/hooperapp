import SwiftUI

struct HeaderBar: View {
    var title: String = "Hoop With Intention"

    var body: some View {
        HStack(spacing: 12) {
            ZStack {
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(Theme.purpleGradient)
                    .frame(width: 38, height: 38)
                Image(systemName: "basketball.fill")
                    .foregroundStyle(.white)
                    .font(.system(size: 18))
            }
            Text(title)
                .font(Theme.FontStyle.header(18))
                .foregroundStyle(Theme.textPrimary)
                .lineLimit(1)
            Spacer()
            Button {
                // Menu action reserved for future settings/navigation.
            } label: {
                Image(systemName: "line.3.horizontal")
                    .font(.system(size: 20, weight: .semibold))
                    .foregroundStyle(Theme.textPrimary)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.top, 8)
        .padding(.bottom, 4)
    }
}
