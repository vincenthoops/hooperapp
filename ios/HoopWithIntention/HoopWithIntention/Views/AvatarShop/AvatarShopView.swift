import SwiftUI

struct AvatarShopView: View {
    @Environment(AppStore.self) private var store
    @State private var selectedCategory: AvatarItem.Category = .jersey

    private var equippedByCategory: [AvatarItem.Category: AvatarItem] {
        var result: [AvatarItem.Category: AvatarItem] = [:]
        for category in AvatarItem.Category.allCases {
            result[category] = store.equippedItem(in: category)
        }
        return result
    }

    private var itemsInCategory: [AvatarItem] {
        store.shopCatalog.filter { $0.category == selectedCategory }
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                HStack {
                    Text("Avatar Shop")
                        .font(Theme.FontStyle.header(24))
                        .foregroundStyle(Theme.textPrimary)
                    Spacer()
                    CoinBadge(amount: store.profile.coinBalance)
                }

                AvatarPreview(equipped: equippedByCategory)

                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 10) {
                        ForEach(AvatarItem.Category.allCases) { category in
                            Button {
                                selectedCategory = category
                            } label: {
                                Label(category.rawValue, systemImage: category.icon)
                                    .font(Theme.FontStyle.caption(13))
                                    .foregroundStyle(selectedCategory == category ? .white : Theme.textSecondary)
                                    .padding(.horizontal, 14)
                                    .padding(.vertical, 8)
                                    .background(selectedCategory == category ? AnyShapeStyle(Theme.purpleGradient) : AnyShapeStyle(Color.white.opacity(0.06)))
                                    .clipShape(Capsule())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }

                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 14) {
                    ForEach(itemsInCategory) { item in
                        shopItemCard(item)
                    }
                }
            }
            .padding(20)
            .padding(.bottom, 60)
        }
        .background(Theme.background.ignoresSafeArea())
        .navigationTitle("Avatar Shop")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func shopItemCard(_ item: AvatarItem) -> some View {
        let owned = store.profile.ownedItemIDs.contains(item.id)
        let equipped = store.isEquipped(item)

        return CardView(padding: 14) {
            VStack(spacing: 10) {
                ZStack(alignment: .topTrailing) {
                    RoundedRectangle(cornerRadius: 14)
                        .fill(Color(hex: item.tintHex).opacity(0.25))
                        .frame(height: 80)
                        .overlay(
                            Image(systemName: item.category.icon)
                                .font(.system(size: 28))
                                .foregroundStyle(Color(hex: item.tintHex))
                        )
                    if equipped {
                        Image(systemName: "checkmark.circle.fill")
                            .foregroundStyle(Theme.purpleGradient)
                            .background(Circle().fill(.white))
                            .padding(6)
                    }
                }

                Text(item.name)
                    .font(Theme.FontStyle.body(13))
                    .foregroundStyle(Theme.textPrimary)
                    .lineLimit(2)
                    .multilineTextAlignment(.center)
                    .frame(maxWidth: .infinity)

                Button {
                    if owned {
                        store.equip(item: item)
                    } else {
                        store.purchase(item: item)
                    }
                } label: {
                    Text(buttonTitle(owned: owned, equipped: equipped, price: item.price))
                        .font(Theme.FontStyle.caption(12))
                        .fontWeight(.semibold)
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 8)
                        .background(equipped ? AnyShapeStyle(Color.white.opacity(0.1)) : AnyShapeStyle(Theme.purpleGradient))
                        .clipShape(Capsule())
                }
                .buttonStyle(.plain)
                .disabled(equipped || (!owned && store.profile.coinBalance < item.price))
            }
        }
    }

    private func buttonTitle(owned: Bool, equipped: Bool, price: Int) -> String {
        if equipped { return "Equipped" }
        if owned { return "Equip" }
        return "\(price) coins"
    }
}
