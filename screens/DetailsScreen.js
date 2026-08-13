import React from 'react';
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';
import { COLORS, PASTELES } from '../theme';

export default function DetailsScreen({ route }) {
  const { proyecto } = route.params;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.contenido}>
      <Image source={{ uri: proyecto.imagen }} style={styles.imagen} />

      <Text style={styles.nombre}>{proyecto.nombre}</Text>
      <Text style={styles.descripcion}>{proyecto.descripcionLarga}</Text>

      <Text style={styles.subtitulo}>Tecnologías utilizadas</Text>
      <View style={styles.tags}>
        {proyecto.tecnologias.map((tec, index) => {
          const color = PASTELES[index % PASTELES.length];
          return (
            <View key={index} style={[styles.tag, { backgroundColor: color.fondo }]}>
              <Text style={[styles.tagTexto, { color: color.texto }]}>{tec}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: COLORS.fondo },
  contenido: { padding: 20 },
  imagen: { width: '100%', height: 200, borderRadius: 20, marginBottom: 18 },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textoTitulo,
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 15,
    color: COLORS.textoSuave,
    lineHeight: 23,
    marginBottom: 22,
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textoTitulo,
    marginBottom: 12,
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 16 },
  tagTexto: { fontSize: 13, fontWeight: '600' },
});