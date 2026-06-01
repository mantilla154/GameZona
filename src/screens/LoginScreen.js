import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable } from 'react-native';
import { validateUser } from './data/usersDB';

const LoginScreen = ({ navigation }) => {
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);

    const handleLogin = () => {
        if (!correo || !password) {
            Alert.alert('Error', 'Debes ingresar correo y contraseña');
            return;
        }

        const result = validateUser(correo, password);

        if (!result.ok) {
            if (result.reason === 'not_found') {
                Alert.alert('Error', 'No existe un usuario con ese correo');
            } else if (result.reason === 'wrong_password') {
                Alert.alert('Error', 'Contraseña incorrecta');
            }
            return;
        }

        navigation.navigate('Home');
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
                <Text style={styles.cardTitle}>Iniciar Sesión</Text>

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

                <Pressable style={styles.loginButton} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
                </Pressable>

                <View style={styles.linksContainer}>
                    <Text style={styles.linkText}>
                        ¿No tienes cuenta?{' '}
                        <Text
                            style={styles.linkHighlight}
                            onPress={() => navigation.navigate('Register')}
                        >
                            Registrarse
                        </Text>
                    </Text>
                    <Pressable onPress={() => navigation.navigate('Admin')}>
                        <Text style={styles.adminLink}>Acceso Admin</Text>
                    </Pressable>
                </View>

                {/* Indicadores de página */}
                <View style={styles.dotsContainer}>
                    <View style={[styles.dot, styles.dotActive]} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </View>
            </View>

        </View>
    );
};

export default LoginScreen;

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
    loginButton: {
        backgroundColor: '#7c3aed',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 16,
    },
    loginButtonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    linksContainer: {
        alignItems: 'center',
        gap: 10,
    },
    linkText: {
        color: '#cccccc',
        fontSize: 14,
    },
    linkHighlight: {
        color: '#a78bfa',
        fontWeight: '600',
    },
    adminLink: {
        color: '#a78bfa',
        fontWeight: '600',
        fontSize: 14,
        marginTop: 4,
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