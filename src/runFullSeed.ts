import {seedFirestore} from "./utils/fullSeedFirestore";

// Global window nesnesine runFullSeed fonksiyonunu ekle
declare global {
    interface Window {
        runFullSeed: () => Promise<void>;
    }
}

// Fonksiyonu tanımla
const runFullSeed = async () => {
    try {
        console.log("🚀 Full seed başlatılıyor...");
        await seedFirestore();
        console.log("✅ Full seed başarıyla tamamlandı!");
    } catch (error) {
        console.error("❌ Full seed sırasında hata:", error);
    }
};

// Fonksiyonu global olarak erişilebilir yap
window.runFullSeed = runFullSeed;

console.log(
    '📋 Full seed hazır! Browser console\'da "runFullSeed()" yazarak çalıştırabilirsiniz.'
);

export {runFullSeed};
