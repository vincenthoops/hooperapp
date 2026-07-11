import SwiftUI

struct PrimaryButton: View {
    let title: String
    var icon: String?
    var action: () -> Void

    init(title: String, icon: String? = nil, action: @escaping () -> Void) {
        self.title = title
        self.icon = icon
        self.action = action
    }

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                if let icon {
                    Image(systemName: icon)
                }
                Text(title)
                    .font(Theme.FontStyle.body(16))
                    .fontWeight(.semibold)
            }
            .foregroundStyle(.white)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 16)
            .background(Theme.purpleGradient)
            .clipShape(RoundedRectangle(cornerRadius: 18, style: .continuous))
        }
        .buttonStyle(.plain)
    }
}

struct CircularIconButton: View {
    let systemImage: String
    var size: CGFloat = 56
    var action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: systemImage)
                .font(.system(size: size * 0.4, weight: .bold))
                .foregroundStyle(.white)
                .frame(width: size, height: size)
                .background(Theme.purpleGradient)
                .clipShape(Circle())
                .shadow(color: Theme.purpleDeep.opacity(0.5), radius: 10, x: 0, y: 4)
        }
        .buttonStyle(.plain)
    }
}
