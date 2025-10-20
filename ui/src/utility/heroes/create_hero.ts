import { Transaction } from "@mysten/sui/transactions";

export const createHero = (
  packageId: string,
  name: string,
  imageUrl: string,
  power: string,
) => {
  const tx = new Transaction();

  // Bir kahraman oluşturmak için moveCall ekler
  tx.moveCall({
    target: `${packageId}::hero::create_hero`, // İpucuna göre hedef modül 'arena' olarak ayarlandı
    arguments: [
      tx.pure.string(name),
      tx.pure.string(imageUrl),
      tx.pure.u64(BigInt(power))
    ],
  });

  return tx;
};
