import { Transaction } from "@mysten/sui/transactions";

export const transferHero = (heroId: string, to: string) => {
  const tx = new Transaction();

  // Bir kahramanı başka bir adrese transfer eder.
  tx.transferObjects([tx.object(heroId)], to);

  return tx;
};