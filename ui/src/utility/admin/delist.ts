import { Transaction } from "@mysten/sui/transactions";

export const delist = (
  packageId: string,
  listHeroId: string,
  adminCapId: string,
) => {
  const tx = new Transaction();

  // Bir kahramanı listeden kaldırmak için moveCall ekler (Yalnızca Admin)
  // Bu işlem kahramanı orijinal satıcısına iade eder.
  tx.moveCall({
    target: `${packageId}::marketplace::delist`,
    arguments: [
      tx.object(adminCapId), // Admin yeteneği nesnesi
      tx.object(listHeroId)  // Listeden kaldırılacak kahraman nesnesi
    ],
  });

  return tx;
};