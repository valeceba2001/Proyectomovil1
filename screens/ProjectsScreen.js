import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProjectsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla de Proyectos</Text>
      <Button
        title="Probar navegación a Detalles"
        onPress={() => navigation.navigate('Detalles')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  text: { fontSize: 20 },
});