import SwiftUI

extension Color {
    init(hex: String) {
        let scanner = Scanner(string: hex.trimmingCharacters(in: CharacterSet(charactersIn: "#")))
        var rgb: UInt64 = 0
        scanner.scanHexInt64(&rgb)
        let r = Double((rgb >> 16) & 0xFF) / 255
        let g = Double((rgb >> 8) & 0xFF) / 255
        let b = Double(rgb & 0xFF) / 255
        self.init(red: r, green: g, blue: b)
    }
}

enum Theme {
    static let background = Color(hex: "0A0A0A")
    static let card = Color(hex: "1C1C1E")
    static let textPrimary = Color.white
    static let textSecondary = Color(hex: "9B9BA1")
    static let purpleLight = Color(hex: "C9A6F5")
    static let purpleDeep = Color(hex: "7B4FE0")
    static let statusGreen = Color(hex: "34C759")

    static let purpleGradient = LinearGradient(
        colors: [purpleLight, purpleDeep],
        startPoint: .topLeading,
        endPoint: .bottomTrailing
    )

    static let cardCornerRadius: CGFloat = 22

    enum FontStyle {
        static func header(_ size: CGFloat) -> Font {
            .system(size: size, weight: .bold, design: .rounded)
        }

        static func body(_ size: CGFloat = 16) -> Font {
            .system(size: size, weight: .medium, design: .rounded)
        }

        static func caption(_ size: CGFloat = 13) -> Font {
            .system(size: size, weight: .regular, design: .rounded)
        }
    }
}
