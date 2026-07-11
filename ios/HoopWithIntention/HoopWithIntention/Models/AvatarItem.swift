import Foundation

struct AvatarItem: Identifiable, Codable, Hashable {
    let id: UUID
    var name: String
    var category: Category
    var price: Int
    var imageAssetName: String
    var tintHex: String

    enum Category: String, Codable, CaseIterable, Identifiable, Hashable {
        case jersey = "Jerseys"
        case shoes = "Shoes"
        case accessory = "Accessories"
        case background = "Backgrounds"

        var id: String { rawValue }

        var icon: String {
            switch self {
            case .jersey: return "tshirt.fill"
            case .shoes: return "shoeprints.fill"
            case .accessory: return "sparkles"
            case .background: return "photo.fill"
            }
        }
    }
}
