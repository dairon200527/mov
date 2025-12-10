import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Menu from '../Componentes/Menu';
import Posts from '../Componentes/Posts';

const Principal = () => {
  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Menu />
      <Posts />
      {/* Puedes agregar más Posts aquí */}
      {/* <Posts /> */}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    paddingBottom: 100, // Espacio para que el contenido no quede tapado por el botón del chat
  },
});

export default Principal;