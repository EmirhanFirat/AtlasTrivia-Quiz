import { StyleSheet, Text, View } from 'react-native';

// GEÇİCİ EKRAN: Kaydedilen sorular ileride burada listelenecek.
export default function SavedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Henüz kayıt yok</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 16 },
});