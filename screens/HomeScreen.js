import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { perfil } from '../data/datos';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      {/* Foto de perfil */}
      <Image source={{ uri: perfil.foto }} style={styles.foto} />

      {/* Nombre y título */}
      <Text style={styles.nombre}>{perfil.nombre}</Text>
      <Text style={styles.titulo}>{perfil.titulo}</Text>

      {/* Descripción */}
      <Text style={styles.descripcion}>{perfil.descripcion}</Text>

      {/* Menú de navegación */}
      <View style={styles.menu}>
        <TouchableOpacity
          style={styles.boton}
          onPress={() => navigation.navigate('Proyectos')}
        >
          <Text style={styles.botonTexto}>Ver mis proyectos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: '#f8fafc' },
  container: { alignItems: 'center', padding: 24 },
  foto: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginTop: 20,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#2563eb',
  },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  titulo: {
    fontSize: 16,
    color: '#2563eb',
    marginTop: 4,
    textAlign: 'center',
  },
  descripcion: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
  },
  menu: { marginTop: 24, width: '100%' },
  boton: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
});