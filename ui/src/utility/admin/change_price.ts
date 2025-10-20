import { Transaction } from "@mysten/sui/transactions";

export const changePrice = (packageId: string, listHeroId: string, newPriceInSui: string, adminCapId: string) => {
  const tx = new Transaction();

  // 1 SUI'yi MIST'e dönüştürür (1 SUI = 1,000,000,000 MIST)
  const newPriceInMist = BigInt(parseFloat(newPriceInSui) * 1_000_000_000);

  // Kahraman fiyatını değiştirmek için moveCall ekler (Yalnızca Admin)
  tx.moveCall({
    target: `${packageId}::marketplace::change_the_price`,
    arguments: [
      tx.object(adminCapId),       // Admin yeteneği nesnesi
      tx.object(listHeroId),       // Listelenen kahraman nesnesi
      tx.pure.u64(newPriceInMist.toString()) // Yeni fiyat (MIST cinsinden)
    ],
  });

  return tx;
};