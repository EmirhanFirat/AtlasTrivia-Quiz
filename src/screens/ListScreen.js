import { Button, StyleSheet, Text, View } from 'react-native';

// GEÇİCİ EKRAN: Navigasyonu denemek için. Sonraki adımda gerçek listeyi yazacağız.
const ORNEK_SORU = {
  question: 'What is the capital of Australia?',
  difficulty: 'easy',
  correct_answer: 'Canberra',
  incorrect_answers: ['Sydney', 'Melbourne', 'Perth'],
};

export default function ListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Liste ekranı (geçici)</Text>
      <Button
        title="Örnek soruyu aç"
        // 'Detay' ekranına git ve soruyu parametre olarak gönder
        onPress={() => navigation.navigate('Detay', { question: ORNEK_SORU })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  text: { fontSize: 16 },
});