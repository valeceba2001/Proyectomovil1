import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { perfil } from '../data/datos';
import { COLORS, PASTELES } from '../theme';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      {/* Encabezado con saludo y avatar */}
      <View style={styles.hero}>
        <View style={styles.heroTexto}>
          <Text style={styles.saludo}>Hola, soy</Text>
          <Text style={styles.nombre}>{perfil.nombre}</Text>
          <View style={styles.pill}>
            <Text style={styles.pillTexto}>{perfil.titulo}</Text>
          </View>
        </View>
        <Image source={{ uri: perfil.foto }} style={styles.foto} />
      </View>

      {/* Sobre mí */}
      <View style={styles.card}>
        <Text style={styles.descripcion}>{perfil.descripcion}</Text>
      </View>

      {/* Menú de accesos */}
      <Text style={styles.seccion}>Explora</Text>
      <View style={styles.menu}>
        <TouchableOpacity
          style={[styles.tile, { backgroundColor: PASTELES[0].fondo }]}
          onPress={() => navigation.navigate('Proyectos')}
        >
          <Ionicons name="briefcase" size={26} color={PASTELES[0].texto} />
          <Text style={[styles.tileTexto, { color: PASTELES[0].texto }]}>
            Proyectos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tile, { backgroundColor: PASTELES[1].fondo }]}
          onPress={() => Linking.openURL('mailto:' + perfil.email)}
        >
          <Ionicons name="mail" size={26} color={PASTELES[1].texto} />
          <Text style={[styles.tileTexto, { color: PASTELES[1].texto }]}>
            Contacto
          </Text>
        </TouchableOpacity>
      </View>

      {/* Habilidades */}
      <Text style={styles.seccion}>Habilidades</Text>
      <View style={styles.chips}>
        {perfil.habilidades.map((h, i) => {
          const color = PASTELES[i % PASTELES.length];
          return (
            <View key={i} style={[styles.skillChip, { backgroundColor: color.fondo }]}>
              <Text style={[styles.skillTexto, { color: color.texto }]}>{h}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { backgroundColor: COLORS.fondo },
  container: { padding: 20, paddingTop: 28 },
  hero: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  heroTexto: { flex: 1 },
  saludo: { fontSize: 13, color: COLORS.textoSuave },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textoTitulo,
    marginTop: 2,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.rosaClaro,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginTop: 8,
  },
  pillTexto: { color: COLORS.acentoTexto, fontSize: 12, fontWeight: '600' },
  foto: { width: 66, height: 66, borderRadius: 20, marginLeft: 12 },
  card: {
    backgroundColor: COLORS.blanco,
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },
  descripcion: { fontSize: 14, color: COLORS.textoSuave, lineHeight: 21 },
  seccion: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textoTitulo,
    marginBottom: 12,
  },
  menu: { flexDirection: 'row', gap: 14, marginBottom: 22 },
  tile: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: 'center',
  },
  tileTexto: { fontSize: 13, fontWeight: '600', marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  skillChip: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 16 },
  skillTexto: { fontSize: 12, fontWeight: '600' },
});