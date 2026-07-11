import { PrismaClient } from "@prisma/client";
import catalog from "../../shared/shopCatalog.json";

const prisma = new PrismaClient();

async function main() {
  for (const item of catalog as any[]) {
    await prisma.shopItem.upsert({
      where: { slug: item.slug },
      update: { name: item.name, slot: item.slot, price: item.price, assetKey: item.assetKey, rarity: item.rarity },
      create: item,
    });
  }
  console.log(`Seeded ${catalog.length} shop items.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
