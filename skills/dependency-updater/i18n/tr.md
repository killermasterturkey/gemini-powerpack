# Skill: Bağımlılık Güncelleyici

Çağrıldığında:
1. Projenin bağımlılık dosyasını (`package.json`, `requirements.txt`, vb.) ayrıştırın.
2. Yerel komutları (örn. `npm outdated`) kullanarak güncel olmayan paketleri kontrol edin.
3. Bir güncelleme kırıcı değişiklikler (breaking changes) içeriyorsa, yerel kodda hangi değişikliklerin yapılması gerektiğini belirlemek için sürüm notlarını (Web Fetch MCP aracılığıyla) analiz edin.
4. Paketi güncelleyin.
5. Yerel kodu yeni paketin API'sine uyacak şekilde düzenleyin.
6. Test paketini çalıştırın. Başarısız olursa, testler geçene kadar kodu düzeltin.
7. Başarılı yükseltmeyi kullanıcıya raporlayın.
