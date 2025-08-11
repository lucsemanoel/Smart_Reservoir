import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CadastroUsuario = ({ navigation }) => {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [cpf, setCpf] = useState('');
    const [telefone, setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [showSenha, setShowSenha] = useState(false);

    const handleCadastro = async () => {
        if (!nome || !email || !cpf || !telefone || !senha) {
            Alert.alert('Erro', 'Preencha todos os campos!');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/usuarios/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome,
                    cpf,
                    telefone,
                    email,
                    password: senha
                }),
            });

            const data = await response.json();

            if (response.ok) {
                Alert.alert('Sucesso', data.msg);
                navigation.goBack(); // Volta para ListaUsuarios
            } else {
                throw new Error(data.msg_erro || 'Erro ao cadastrar');
            }
        } catch (error) {
            Alert.alert('Erro', error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo} testID="titulo-app">SMART RESERVOIR</Text>
            <Text style={styles.subtitulo} testID="subtitulo-cadastro">Cadastre-se</Text>

            <TextInput
                style={styles.input}
                placeholder="Joao.Silva"
                value={nome}
                onChangeText={setNome}
                testID="input-nome"
            />

            <TextInput
                style={styles.input}
                placeholder="Joao.silva@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                testID="input-email"
            />

            <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                value={cpf}
                onChangeText={setCpf}
                keyboardType="numeric"
                testID="input-cpf"
            />

            <TextInput
                style={styles.input}
                placeholder="[64]99999-9999"
                value={telefone}
                onChangeText={setTelefone}
                keyboardType="phone-pad"
                testID="input-telefone"
            />

            <View style={styles.passwordContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Digite sua senha"
                    secureTextEntry={!showSenha}
                    value={senha}
                    onChangeText={setSenha}
                    testID="input-senha"
                />
                <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowSenha(!showSenha)}
                    testID="botao-mostrar-senha"
                >
                    <Ionicons
                        name={showSenha ? 'eye' : 'eye-off'}
                        size={24}
                        color="#888"
                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.botao} onPress={handleCadastro} testID="botao-cadastrar">
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', padding: 20, justifyContent: 'center' },
    titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#1a73e8' },
    subtitulo: { fontSize: 20, textAlign: 'center', marginBottom: 30, color: '#333' },
    input: { height: 50, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, paddingHorizontal: 15, marginBottom: 15, fontSize: 16 },
    passwordContainer: { position: 'relative' },
    eyeIcon: { position: 'absolute', right: 15, top: 13 },
    botao: { backgroundColor: '#1a73e8', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20, marginBottom: 15 },
    textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default CadastroUsuario;
