import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  Pressable, ScrollView, Image
} from 'react-native';
import { getGames } from './data/gamesDB';

const HomeScreen = ({ navigation }) => {
  const [busqueda, setBusqueda] = useState('');

  const juegos = getGames();

  const juegosFiltrados = juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>

      {/* Encabezado */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>🎮 GameZone</Text>
          <Text style={styles.headerSubtitle}>Tu tienda de videojuegos</Text>
        </View>
        <Pressable
          style={styles.adminButton}
          onPress={() => navigation.navigate('Admin')}
        >
          <Text style={styles.adminButtonText}>Admin</Text>
        </Pressable>
      </View>

      {/* Buscador */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar videojuegos..."
          placeholderTextColor="#888"
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      {/* Contador */}
      <Text style={styles.contador}>{juegosFiltrados.length} videojuegos</Text>

      {/* Lista de juegos */}
      {juegosFiltrados.map((juego) => (
        <View key={juego.id} style={styles.gameCard}>

          <View style={styles.gameThumb}>
            {juego.imagen ? (
              <Image source={juego.imagen} style={styles.gameImage} />
            ) : (
              <Text style={styles.gameEmoji}>🎮</Text>
            )}
          </View>

          <View style={styles.gameInfo}>
            <Text style={styles.gameCategoria}>{juego.categoria}</Text>
            <Text style={styles.gameTitulo}>{juego.titulo}</Text>
            <Text style={styles.gameRating}>⭐ {juego.rating}</Text>
            <View style={styles.gameFooter}>
              <Text style={styles.gamePrecio}>${juego.precio}</Text>
              <Pressable style={styles.comprarButton}>
                <Text style={styles.comprarText}>Comprar</Text>
              </Pressable>
            </View>
          </View>

        </View>
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0a1e',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#a78bfa',
  },
  adminButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  adminButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1030',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2d1f5e',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    paddingVertical: 12,
    fontSize: 15,
  },
  contador: {
    color: '#a78bfa',
    fontSize: 13,
    marginBottom: 12,
  },
  gameCard: {
    backgroundColor: '#1a1030',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  gameThumb: {
    width: '100%',
    height: 160,
    backgroundColor: '#2d1f5e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameImage: {
    width: '100%',
    height: 160,
  },
  gameEmoji: {
    fontSize: 48,
  },
  gameInfo: {
    padding: 14,
  },
  gameCategoria: {
    color: '#ffffff',
    backgroundColor: '#2d1f5e',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    fontSize: 11,
    marginBottom: 6,
  },
  gameTitulo: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
  },
  gameRating: {
    color: '#f59e0b',
    fontSize: 13,
    marginBottom: 8,
  },
  gameFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gamePrecio: {
    color: '#a78bfa',
    fontWeight: 'bold',
    fontSize: 18,
  },
  comprarButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  comprarText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});