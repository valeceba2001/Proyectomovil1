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

export default function ProjectsScreen({ navigation }) {
  // Guardamos los proyectos en el estado local (useState)
  const [proyectos] = useState(datosProyectos);

  // Cómo se dibuja cada tarjeta de la lista
  const renderTarjeta = ({ item }) => (
    <TouchableOpacity
      style={styles.tarjeta}
      onPress={() => navigation.navigate('Detalles', { proyecto: item })}
    >
      <Image source={{ uri: item.imagen }} style={styles.imagen} />
      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.descripcion}>{item.descripcionCorta}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={styles.lista}
      contentContainerStyle={styles.contenido}
      data={proyectos}
      keyExtractor={(item) => item.id}
      renderItem={renderTarjeta}
      ListHeaderComponent={<Text style={styles.titulo}>Mis Proyectos</Text>}
    />
  );
}

const styles = StyleSheet.create({
  lista: { backgroundColor: '#f8fafc' },
  contenido: { padding: 16 },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 16,
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    // Sombra (Android + iOS)
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagen: { width: '100%', height: 160 },
  info: { padding: 14 },
  nombre: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 4,
  },
  descripcion: { fontSize: 14, color: '#64748b' },
});