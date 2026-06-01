import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet,
  Alert, Pressable, ScrollView, Image
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { getGames, addGame, deleteGame } from './data/gamesDB';

const ADMIN_EMAIL    = 'admin@gamezone.com';
const ADMIN_PASSWORD = 'admin123';

// ── SubPantalla: Login Admin ──────────────────────────────────────────────────
const AdminLoginScreen = ({ onLoginSuccess }) => {
  const [correo,   setCorreo]   = useState('');
  const [password, setPassword] = useState('');
  const [mostrar,  setMostrar]  = useState(false);

  const handleLogin = () => {
    if (!correo || !password) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    if (correo !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      Alert.alert('Error', 'Credenciales de administrador incorrectas');
      return;
    }
    onLoginSuccess();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>🎮</Text>
        </View>
        <Text style={styles.appTitle}>GameZone</Text>
        <Text style={styles.appSubtitle}>Panel de Administrador</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Acceso Admin</Text>

        <Text style={styles.label}>Correo administrador</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>✉</Text>
          <TextInput
            style={styles.input}
            placeholder="admin@gamezone.com"
            placeholderTextColor="#888"
            keyboardType="email-address"
            autoCapitalize="none"
            value={correo}
            onChangeText={setCorreo}
          />
        </View>

        <Text style={styles.label}>Contraseña</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#888"
            secureTextEntry={!mostrar}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable onPress={() => setMostrar(!mostrar)}>
            <Text style={styles.inputIcon}>{mostrar ? '🙈' : '👁'}</Text>
          </Pressable>
        </View>

        <Pressable style={styles.mainButton} onPress={handleLogin}>
          <Text style={styles.mainButtonText}>Ingresar como Admin</Text>
        </Pressable>
      </View>
    </View>
  );
};

// ── SubPantalla: Panel Admin ──────────────────────────────────────────────────
const AdminPanel = ({ onLogout }) => {
  const [lista,      setLista]     = useState(getGames());
  const [titulo,     setTitulo]    = useState('');
  const [categoria,  setCategoria] = useState('');
  const [precio,     setPrecio]    = useState('');
  const [rating,     setRating]    = useState('');
  const [imagenUri,  setImagenUri] = useState(null);

  const handleSeleccionarImagen = async () => {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert('Permiso requerido', 'Necesitas dar permiso para acceder a la galería');
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });

    if (!resultado.canceled) {
      setImagenUri(resultado.assets[0].uri);
    }
  };

  const handleAgregar = () => {
    if (!titulo || !categoria || !precio || !rating) {
      Alert.alert('Error', 'Completa todos los campos del juego');
      return;
    }
    const nuevo = addGame(titulo, categoria, precio, rating, imagenUri);
    setLista(getGames());
    setTitulo('');
    setCategoria('');
    setPrecio('');
    setRating('');
    setImagenUri(null);
    Alert.alert('Éxito', `"${nuevo.titulo}" agregado correctamente`);
  };

  const handleEliminar = (id, nombre) => {
    Alert.alert(
      'Eliminar juego',
      `¿Seguro que quieres eliminar "${nombre}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            deleteGame(id);
            setLista(getGames());
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.panelContainer}>

      <View style={styles.panelHeader}>
        <View>
          <Text style={styles.panelTitle}>GameZone</Text>
          <Text style={styles.panelSubtitle}>Admin</Text>
        </View>
        <Pressable style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutText}>🚪 Salir</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>+ Agregar Videojuego</Text>

        <Text style={styles.label}>Título</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>🎮</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre del juego"
            placeholderTextColor="#888"
            value={titulo}
            onChangeText={setTitulo}
          />
        </View>

        <Text style={styles.label}>Categoría</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>🏷</Text>
          <TextInput
            style={styles.input}
            placeholder="Acción, RPG, Deportes..."
            placeholderTextColor="#888"
            value={categoria}
            onChangeText={setCategoria}
          />
        </View>

        <Text style={styles.label}>Precio ($)</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>💲</Text>
          <TextInput
            style={styles.input}
            placeholder="59.99"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={precio}
            onChangeText={setPrecio}
          />
        </View>

        <Text style={styles.label}>Rating (1-5)</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.inputIcon}>⭐</Text>
          <TextInput
            style={styles.input}
            placeholder="4.5"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={rating}
            onChangeText={setRating}
          />
        </View>

        {/* Selector de imagen */}
        <Text style={styles.label}>Imagen del juego</Text>
        <Pressable style={styles.imagePicker} onPress={handleSeleccionarImagen}>
          {imagenUri ? (
            <Image source={{ uri: imagenUri }} style={styles.imagePreview} />
          ) : (
            <Text style={styles.imagePickerText}>📷 Seleccionar desde galería</Text>
          )}
        </Pressable>

        <Pressable style={styles.mainButton} onPress={handleAgregar}>
          <Text style={styles.mainButtonText}>Agregar Juego</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>{lista.length} videojuegos</Text>

      {lista.map((juego) => (
        <View key={juego.id} style={styles.gameCard}>
          <View style={styles.gameInfo}>
            <View style={styles.gameThumb}>
              {juego.imagen ? (
                <Image
                  source={typeof juego.imagen === 'string' ? { uri: juego.imagen } : juego.imagen}
                  style={styles.gameThumbImage}
                />
              ) : (
                <Text style={styles.gameThumbIcon}>🎮</Text>
              )}
            </View>
            <View style={styles.gameDetails}>
              <Text style={styles.gameTitle}>{juego.titulo}</Text>
              <Text style={styles.gameMeta}>{juego.categoria}</Text>
              <Text style={styles.gameStar}>⭐ {juego.rating}</Text>
              <Text style={styles.gamePrice}>${juego.precio}</Text>
            </View>
          </View>

          <Pressable
            style={styles.deleteButton}
            onPress={() => handleEliminar(juego.id, juego.titulo)}
          >
            <Text style={styles.deleteIcon}>🗑</Text>
          </Pressable>
        </View>
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

// ── Componente principal ──────────────────────────────────────────────────────
const AdminScreen = () => {
  const [autenticado, setAutenticado] = useState(false);

  if (!autenticado) {
    return <AdminLoginScreen onLoginSuccess={() => setAutenticado(true)} />;
  }
  return <AdminPanel onLogout={() => setAutenticado(false)} />;
};

export default AdminScreen;

// ── Estilos ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0a1e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header:      { alignItems: 'center', marginBottom: 30 },
  logoCircle:  { width: 70, height: 70, borderRadius: 35, backgroundColor: '#7c3aed', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  logoIcon:    { fontSize: 32 },
  appTitle:    { fontSize: 28, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
  appSubtitle: { fontSize: 14, color: '#a78bfa' },

  card:      { width: '100%', backgroundColor: '#1a1030', borderRadius: 16, padding: 24, marginBottom: 16 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', marginBottom: 20 },

  label: { color: '#a78bfa', fontWeight: '600', marginBottom: 6, marginTop: 8 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#0f0a1e', borderWidth: 1,
    borderColor: '#2d1f5e', borderRadius: 8,
    paddingHorizontal: 12, marginBottom: 8,
  },
  inputIcon: { fontSize: 16, marginRight: 8, color: '#888' },
  input:     { flex: 1, color: '#ffffff', paddingVertical: 12, fontSize: 15 },

  imagePicker: {
    backgroundColor: '#0f0a1e', borderWidth: 1,
    borderColor: '#2d1f5e', borderRadius: 8,
    height: 120, alignItems: 'center',
    justifyContent: 'center', marginBottom: 8,
    overflow: 'hidden',
  },
  imagePickerText: { color: '#888', fontSize: 15 },
  imagePreview:    { width: '100%', height: 120 },

  mainButton:     { backgroundColor: '#7c3aed', borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  mainButtonText: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },

  panelContainer: { flex: 1, backgroundColor: '#0f0a1e', padding: 16 },
  panelHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 40 },
  panelTitle:     { fontSize: 22, fontWeight: 'bold', color: '#ffffff' },
  panelSubtitle:  { fontSize: 13, color: '#a78bfa' },
  logoutButton:   { backgroundColor: '#2d1f5e', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  logoutText:     { color: '#a78bfa', fontWeight: '600' },

  sectionTitle: { color: '#a78bfa', fontSize: 14, marginBottom: 12, marginLeft: 4 },

  gameCard:      { backgroundColor: '#1a1030', borderRadius: 12, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  gameInfo:      { flexDirection: 'row', alignItems: 'center', flex: 1 },
  gameThumb:     { width: 56, height: 56, borderRadius: 10, backgroundColor: '#2d1f5e', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  gameThumbImage:{ width: 56, height: 56, borderRadius: 10 },
  gameThumbIcon: { fontSize: 28 },
  gameDetails:   { flex: 1 },
  gameTitle:     { color: '#ffffff', fontWeight: 'bold', fontSize: 15, marginBottom: 2 },
  gameMeta:      { color: '#888', fontSize: 12, marginBottom: 4 },
  gameStar:      { color: '#f59e0b', fontSize: 12 },
  gamePrice:     { color: '#a78bfa', fontWeight: '600', fontSize: 13 },

  deleteButton: { backgroundColor: '#3b0a0a', borderRadius: 8, padding: 10, marginLeft: 8 },
  deleteIcon:   { fontSize: 18 },
});