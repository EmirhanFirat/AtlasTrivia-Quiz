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
      const response = await fetch(API_URL);
      const data = await response.json();
      // API'den gelen soruların dizisi data.results içinde
      setQuestions(data.results);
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
      keyExtractor={item => item.question}
      renderItem={({ item }) => (
        <Pressable style={styles.card} onPress={() => navigation.navigate('Detail', { question: item })}>
          <Text style={styles.question}>{item.question}</Text>
          <Text style={styles.difficulty}>Zorluk: {item.difficulty}</Text>
        </Pressable>
      )}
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