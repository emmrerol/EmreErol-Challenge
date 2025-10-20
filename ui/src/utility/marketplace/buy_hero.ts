import { Transaction } from "@mysten/sui/transactions";

export const buyHero = (packageId: string, listHeroId: string, priceInSui: string) => {
  const tx = new Transaction();

  // 1. SUI'yi MIST'e dönüştür (1 SUI = 1,000,000,000 MIST)
  const priceInMist = tx.pure.u64(BigInt(parseFloat(priceInSui) * 1_000_000_000));

  // 2. Tam ödeme için gas coin'ini böl
  const [paymentCoin] = tx.splitCoins(tx.gas, [priceInMist]);

  // 3. Bir kahraman satın almak için moveCall ekle
  tx.moveCall({
    target: `${packageId}::marketplace::buy_hero`,
    arguments: [
      tx.object(listHeroId), // Satın alınacak kahraman listeleme nesnesi
      paymentCoin            // Ödeme için oluşturulan coin nesnesi
    ],
  });
    
  return tx;
};