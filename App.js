import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import DetailScreen from './src/screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Sekme simgesi: seçili sekme parlak, diğeri soluk
function TabIcon({ emoji, focused }) {
  return <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>;
}

// Alt sekmeler
function HomeTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#0E7490' }}>
      {/* ── ÇALIŞAN ÖRNEK: Liste sekmesi ── */}
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          title: 'Coğrafya Soruları',
          tabBarLabel: 'Sorular',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🌍" focused={focused} />,
        }}
      />

      {/* ───────── BOŞLUK 1 (6–8 satır) ─────────
          Kaydedilenler sekmesi (üstteki örneğe bakarak):
            • name: "Kaydedilenler", ekran: SavedScreen
            • üst başlık: "Tekrar Edeceğim Sorular"
            • sekme yazısı: "Kaydedilenler", simge: 🔖
          ───────────────────────────────────────── */}

    </Tab.Navigator>
  );
}

// Uygulamanın kökü
export default function App() {
  return (
    <NavigationContainer>
      {/* ───────── BOŞLUK 2 (6–8 satır) ─────────
          Bir Stack.Navigator yaz, içinde iki ekran olsun:
            1. name "Sekmeler" → component HomeTabs
               (bu ekranın KENDİ başlığı gizli olmalı)
            2. name "Detay"    → component DetailScreen, başlık "Soru"
          ───────────────────────────────────────── */}
    </NavigationContainer>
  );
}