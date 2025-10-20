import { Transaction } from "@mysten/sui/transactions";

export const battle = (packageId: string, heroId: string, arenaId: string) => {
  const tx = new Transaction();

  // Bir savaş başlatmak için moveCall ekler
  tx.moveCall({
    target: `${packageId}::arena::battle`,
    arguments: [
      tx.object(heroId), // Savaşacak kahraman nesnesi
      tx.object(arenaId) // Savaşın yapılacağı arena nesnesi
    ],
  });

  return tx;
};