import { Transaction } from "@mysten/sui/transactions";

export const listHero = (
  packageId: string,
  heroId: string,
  priceInSui: string,
) => {
  const tx = new Transaction();

  // SUI'yi MIST'e dönüştür (1 SUI = 1,000,000,000 MIST)
  const priceInMist = BigInt(parseFloat(priceInSui) * 1_000_000_000);

  // Bir kahramanı satışa çıkarmak için moveCall ekle
  tx.moveCall({
    target: `${packageId}::marketplace::list_hero`,
    arguments: [
      tx.object(heroId), // Satışa çıkarılacak kahraman nesnesi
      tx.pure.u64(priceInMist.toString()) // Fiyat (MIST cinsinden)
    ],
  });

  return tx;
};