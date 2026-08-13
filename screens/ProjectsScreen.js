import React, { useState } from 'react';
import {
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import { proyectos as datosProyectos } from '../data/datos';
import { COLORS, PASTELES } from '../theme';

export default function ProjectsScreen({ navigation }) {
  const [proyectos] = useState(datosProyectos);

  const renderTile = ({ item, index }) => {
    const color = PASTELES[index % PASTELES.length];
    return (
      <TouchableOpacity
        style={styles.tile}
        onPress={() => navigation.navigate('Detalles', { proyecto: item })}
      >
        <View style={[styles.imgWrap, { backgroundColor: color.fondo }]}>
          <Image source={{ uri: item.imagen }} style={styles.imagen} />
        </View>
        <Text style={styles.nombre} numberOfLines={1}>
          {item.nombre}
        </Text>
        <View style={[styles.chip, { backgroundColor: color.fondo }]}>
          <Text style={[styles.chipTexto, { color: color.texto }]}>
            {item.tecnologias[0]}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      style={styles.lista}
      contentContainerStyle={styles.contenido}
      data={proyectos}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.fila}
      renderItem={renderTile}
      ListHeaderComponent={<Text style={styles.titulo}>Mis Proyectos</Text>}
    />
  );
}

const styles = StyleSheet.create({
  lista: { backgroundColor: COLORS.fondo },
  contenido: { padding: 18 },
  fila: { justifyContent: 'space-between' },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textoTitulo,
    marginBottom: 18,
  },
  tile: {
    width: '48%',
    backgroundColor: COLORS.blanco,
    borderRadius: 18,
    padding: 10,
    marginBottom: 14,
  },
  imgWrap: {
    height: 90,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
  },
  imagen: { width: '100%', height: '100%' },
  nombre: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textoTitulo,
    marginBottom: 8,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  chipTexto: { fontSize: 11, fontWeight: '600' },
});