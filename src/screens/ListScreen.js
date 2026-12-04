import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

// Varyant c · Coğrafya (category=22), 10 adet çoktan seçmeli soru
const API_URL = 'https://opentdb.com/api.php?amount=10&type=multiple&category=22';

export default function ListScreen({ navigation }) {
  const [questions, setQuestions] = useState([]); // API'den gelen sorular
  const [loading, setLoading] = useState(true); // istek sürüyor mu?
  const [error, setError] = useState(null); // hata mesajı (yoksa null)

  // Soruları API'den çeker. "Tekrar dene" düğmesi de bunu çağırır.
  async function loadQuestions() {
    setLoading(true);
    setError(null);
    try {
      // ───────── BOŞLUK 1 (3–4 satır) ─────────
      // 1. API_URL'e fetch ile istek at, cevabı bekle (await)
      // 2. cevabı .json() ile nesneye çevir (bu da await ister)
      // 3. gelen nesnedeki results dizisini questions state'ine yaz
      // ─────────────────────────────────────────
    } catch (e) {
      // İnternet yoksa fetch hata fırlatır ve buraya düşeriz
      setError('Sorular yüklenemedi. İnternet bağlantını kontrol et.');
    } finally {
      // Başarılı da olsa hatalı da olsa yükleme bitti
      setLoading(false);
    }
  }

  // Ekran ilk açıldığında BİR KEZ çalışır (boş bağımlılık dizisi: [])
  useEffect(() => {
    loadQuestions();
  }, []);

  // Veri gelirken: dönen gösterge
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Sorular yükleniyor...</Text>
      </View>
    );
  }

  // Hata varsa: mesaj ve "Tekrar dene"
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>{error}</Text>
        <Button title="Tekrar dene" onPress={loadQuestions} />
      </View>
    );
  }

  return (
    <FlatList
      data={questions}
      contentContainerStyle={styles.listContent}
      // ───────── BOŞLUK 2 (6–9 satır) ─────────
      // keyExtractor: her satırın anahtarı sorunun metni olsun
      // renderItem: her satır bir Pressable olsun (stil: styles.card)
      //   • içinde soru metni (styles.question) ve difficulty (styles.difficulty)
      //   • basınca Detay ekranına git, soruyu { question: item } olarak gönder
      // ─────────────────────────────────────────
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  info: { fontSize: 16, textAlign: 'center' },
  listContent: { padding: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  question: { fontSize: 16, marginBottom: 6 },
  difficulty: { fontSize: 13, color: '#64748B' },
});