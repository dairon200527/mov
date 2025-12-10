/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import Navegacion from './src/Navegacion/Navegacion';
import ChatBoth from './src/Componentes/ChatBoth';

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar 
          barStyle="light-content" 
          backgroundColor="#000" 
        />
        <View style={styles.container}>
          {/* Sistema de navegación */}
          <Navegacion />
          
          {/* ChatBot flotante - Visible en todas las páginas */}
          <ChatBoth />
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});

export default App;