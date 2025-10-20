import { Transaction } from "@mysten/sui/transactions";

export const createArena = (packageId: string, heroId: string) => {
  const tx = new Transaction();

  // Bir savaş alanı (arena) oluşturmak için moveCall ekler
  tx.moveCall({
    target: `${packageId}::arena::create_arena`,
    arguments: [
      tx.object(heroId) // Arena'ya yerleştirilecek kahraman nesnesi
    ],
  });

  return tx;
};