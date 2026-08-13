import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  // Recibimos el proyecto que se envió por navegación
  const { proyecto } = route.params;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.contenido}>
      <Image source={{ uri: proyecto.imagen }} style={styles.imagen} />

      <Text style={styles.nombre}>{proyecto.nombre}</Text>
      <Text style={styles.descripcion}>{proyecto.descripcionLarga}</Text>

      <Text style={styles.subtitulo}>Tecnologías utilizadas</Text>
      <View style={styles.tags}>
        {proyecto.tecnologias.map((tec, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagTexto}>{tec}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: '#f8fafc' },
  contenido: { padding: 20 },
  imagen: { width: '100%', height: 200, borderRadius: 14, marginBottom: 16 },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 10,
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: '#dbeafe',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  tagTexto: { color: '#1d4ed8', fontSize: 13, fontWeight: '500' },
});