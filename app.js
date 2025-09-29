import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Edwar Leonel Sánchez Banegas</Text>
      <Text style={styles.text}><Text style={styles.bold}>Número de cuenta:</Text> 12140</Text>
      <Text style={styles.text}><Text style={styles.bold}>Carrera:</Text> Certificado en Desarrollo y Diseño Web</Text>
      <Text style={styles.text}><Text style={styles.bold}>Hobbies e intereses:</Text> Me apasiona el diseño UX/UI, la organización de datos y el emprendimiento textil.</Text>
      <Text style={styles.text}><Text style={styles.bold}>Experiencia:</Text> El certificado me ha permitido mejorar mi pensamiento visual, aplicar frameworks técnicos y desarrollar proyectos reales.</Text>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: 'https://blog.unitec.edu/wp-content/uploads/2025/01/favicon-unitec.jpg' }}
          style={styles.image}
        />
        <Image
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg' }}
          style={styles.image}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e0f7fa', // azul claro
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#00796b', // verde oscuro
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#37474f', // gris azulado
    marginBottom: 10,
    textAlign: 'center',
    lineHeight: 22,
  },
  bold: {
    fontWeight: 'bold',
    color: '#004d40',
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    borderRadius: 12,
    backgroundColor: '#ffffff',
    padding: 5,
  },
});
