import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '8.0.1:0',
  releaseNotes: {
    en_US:
      'Urgent: Zebra 7.0.0 stops itself at Mainnet block 3,684,728 (around December 17), and NU8 activates at block 3,685,000. This update brings Zebra 8.0.1, which follows NU8, and lightwalletd 0.7.0, which reads the new v7 transactions so light wallets keep working. Zebra converts its database to the new format in place on first start (no resync); lightwalletd keeps its cache below NU8 and refetches the rest. A Sapling-only miner address is cleared, because Zebra 8 refuses to start with one.',
    es_ES:
      'Urgente: Zebra 7.0.0 se detiene en el bloque 3.684.728 de Mainnet (hacia el 17 de diciembre) y NU8 se activa en el bloque 3.685.000. Esta actualización trae Zebra 8.0.1, que sigue NU8, y lightwalletd 0.7.0, que lee las nuevas transacciones v7 para que las billeteras ligeras sigan funcionando. Zebra convierte su base de datos al nuevo formato en el primer arranque (sin resincronizar); lightwalletd conserva su caché anterior a NU8 y vuelve a obtener el resto. Se borra una dirección de minero solo Sapling, porque Zebra 8 no arranca con ella.',
    de_DE:
      'Dringend: Zebra 7.0.0 hält bei Mainnet-Block 3.684.728 an (etwa am 17. Dezember), und NU8 wird bei Block 3.685.000 aktiv. Dieses Update bringt Zebra 8.0.1, das NU8 folgt, und lightwalletd 0.7.0, das die neuen v7-Transaktionen liest, damit Light Wallets weiter funktionieren. Zebra wandelt seine Datenbank beim ersten Start ohne Neusynchronisierung um; lightwalletd behält seinen Cache unterhalb von NU8 und lädt den Rest neu. Eine reine Sapling-Miner-Adresse wird entfernt, da Zebra 8 damit nicht startet.',
    pl_PL:
      'Pilne: Zebra 7.0.0 zatrzymuje się na bloku Mainnet 3 684 728 (około 17 grudnia), a NU8 aktywuje się na bloku 3 685 000. Ta aktualizacja wprowadza Zebrę 8.0.1, która śledzi NU8, oraz lightwalletd 0.7.0, które odczytuje nowe transakcje v7, dzięki czemu lekkie portfele działają dalej. Zebra konwertuje bazę danych przy pierwszym uruchomieniu bez ponownej synchronizacji; lightwalletd zachowuje pamięć podręczną sprzed NU8 i pobiera resztę ponownie. Adres górnika tylko Sapling zostaje usunięty, bo Zebra 8 nie uruchamia się z nim.',
    fr_FR:
      "Urgent : Zebra 7.0.0 s'arrête au bloc Mainnet 3 684 728 (vers le 17 décembre) et NU8 s'active au bloc 3 685 000. Cette mise à jour apporte Zebra 8.0.1, qui suit NU8, et lightwalletd 0.7.0, qui lit les nouvelles transactions v7 pour que les portefeuilles légers continuent de fonctionner. Zebra convertit sa base de données au premier démarrage sans resynchronisation ; lightwalletd conserve son cache avant NU8 et récupère le reste. Une adresse de mineur uniquement Sapling est effacée, car Zebra 8 refuse de démarrer avec.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
