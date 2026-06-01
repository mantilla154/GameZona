import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable } from 'react-native';
import { saveUser } from './data/usersDB';

const RegisterScreen = ({ navigation }) => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);

    const handleRegister = () => {
        if (!nombre || !correo || !password) {
            Alert.alert('Error', 'Todos los campos son obligatorios');
            return;
        }

        const ok = saveUser(nombre, correo, password);

        if (!ok) {
            Alert.alert('Error', 'Ya existe un usuario con ese correo');
            return;
        }

        Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
            {
                text: 'Ir a Login',
                onPress: () => navigation.navigate('Login'),
            },
        ]);
    };

    return (
        <View style={styles.container}>

            {/* Logo y título */}
            <View style={styles.header}>
                <View style={styles.logoCircle}>
                    <Text style={styles.logoIcon}>🎮</Text>
                </View>
                <Text style={styles.appTitle}>GameZone</Text>
                <Text style={styles.appSubtitle}>Tu tienda de videojuegos</Text>
            </View>

            {/* Tarjeta del formulario */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Crear Cuenta</Text>

                <Text style={styles.label}>Nombre</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.inputIcon}>👤</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Tu nombre"
                        placeholderTextColor="#888"
                        value={nombre}
                        onChangeText={setNombre}
                    />
                </View>

                <Text style={styles.label}>Correo electrónico</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.inputIcon}>✉</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="tu@email.com"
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
                        secureTextEntry={!mostrarPassword}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <Pressable onPress={() => setMostrarPassword(!mostrarPassword)}>
                        <Text style={styles.inputIcon}>{mostrarPassword ? '🙈' : '👁'}</Text>
                    </Pressable>
                </View>

                <Pressable style={styles.registerButton} onPress={handleRegister}>
                    <Text style={styles.registerButtonText}>Registrarme</Text>
                </Pressable>

                <View style={styles.linksContainer}>
                    <Text style={styles.linkText}>
                        ¿Ya tienes cuenta?{' '}
                        <Text
                            style={styles.linkHighlight}
                            onPress={() => navigation.navigate('Login')}
                        >
                            Iniciar Sesión
                        </Text>
                    </Text>
                </View>

                {/* Indicadores de página */}
                <View style={styles.dotsContainer}>
                    <View style={styles.dot} />
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                </View>
            </View>

        </View>
    );
};

export default RegisterScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0a1e',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logoCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#7c3aed',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    logoIcon: {
        fontSize: 32,
    },
    appTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 4,
    },
    appSubtitle: {
        fontSize: 14,
        color: '#a78bfa',
    },
    card: {
        width: '100%',
        backgroundColor: '#1a1030',
        borderRadius: 16,
        padding: 24,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 24,
    },
    label: {
        color: '#a78bfa',
        fontWeight: '600',
        marginBottom: 6,
        marginTop: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0f0a1e',
        borderWidth: 1,
        borderColor: '#2d1f5e',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 8,
    },
    inputIcon: {
        fontSize: 16,
        marginRight: 8,
        color: '#888',
    },
    input: {
        flex: 1,
        color: '#ffffff',
        paddingVertical: 12,
        fontSize: 15,
    },
    registerButton: {
        backgroundColor: '#7c3aed',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 16,
    },
    registerButtonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    linksContainer: {
        alignItems: 'center',
    },
    linkText: {
        color: '#cccccc',
        fontSize: 14,
    },
    linkHighlight: {
        color: '#a78bfa',
        fontWeight: '600',
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        marginTop: 24,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#2d1f5e',
    },
    dotActive: {
        backgroundColor: '#7c3aed',
    },
});