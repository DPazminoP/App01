import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ImcScreen from './screens/ImcScreen';
import TempScreen from './screens/TempScreen';
import FlexScreen from './screens/FlexScreen';
import CalcularScreen from './screens/CalcularScreen';
import ListaScreen from './screens/ListaScreen';

export default function App() {
  return (
    <ListaScreen/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
