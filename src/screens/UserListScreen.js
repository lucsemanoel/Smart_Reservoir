import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Modal,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';

const ListaUsuarios = ({ navigation }) => {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);

    const [modalVisible, setModalVisible] = useState(false);
    const [confirmDel, setConfirmDel] = useState(false);
    const [idUsuarioRem, setIdUsuarioRem] = useState(0);

    const [usuarioEditando, setUsuarioEditando] = useState(null);
    const [nomeEdit, setNomeEdit] = useState('');
    const [emailEdit, setEmailEdit] = useState('');
    const [cpfEdit, setCpfEdit] = useState('');
    const [telefoneEdit, setTelefoneEdit] = useState('');
    const [senhaEdit, setSenhaEdit] = useState('');

    const carregarUsuarios = () => {
        fetch('http://localhost:3000/usuarios/list', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then(response => response.json())
            .then(data => {
                setUsuarios(data.res);
                setLoading(false);
            })
            .catch(error => {
                console.error('Erro ao buscar usuários:', error);
                setLoading(false);
            });
    };

    useFocusEffect(
        React.useCallback(() => {
            carregarUsuarios();
        }, [])
    );

    useEffect(() => {
        carregarUsuarios();
        if (confirmDel) {
            rem(idUsuarioRem);
            setConfirmDel(false);
            carregarUsuarios();
        }
    }, [confirmDel]);

    const handleEditarUsuario = (usuario) => {
        if (usuarioEditando) {
            setUsuarioEditando(null);
        } else {
            setUsuarioEditando(usuario);
            setNomeEdit(usuario.nome);
            setEmailEdit(usuario.email);
            setCpfEdit(usuario.cpf || '');
            setTelefoneEdit(usuario.telefone || '');
            setSenhaEdit(usuario.password || '');
        }
    };

    const salvarEdicao = () => {
        fetch('http://localhost:3000/usuarios/update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                idusuario: usuarioEditando.idusuario,
                nome: nomeEdit,
                email: emailEdit,
                cpf: cpfEdit,
                telefone: telefoneEdit,
                password: senhaEdit,
            }),
        })
            .then(response => response.json())
            .then(() => {
                setUsuarioEditando(null);
                setUsuarios(usuarios.map(u =>
                    (u.idusuario === usuarioEditando.idusuario)
                        ? { ...u, nome: nomeEdit, email: emailEdit, cpf: cpfEdit, telefone: telefoneEdit, password: senhaEdit }
                        : u
                ));
            })
            .catch(error => {
                console.error('Erro ao editar usuário:', error);
            });
    };

    const rem = async (idusuario) => {
        try {
            const res = await axios.post('http://localhost:3000/usuarios/rem', {
                idusuario: idusuario,
            });

            if (res.data.num_erro === 0) {
                alert(res.data.msg);
                carregarUsuarios();
            } else {
                alert(res.data.msg_erro);
            }
        } catch (e) {
            console.log(e);
        }
    };

    const delRegistro = () => {
        setModalVisible(false);
        setConfirmDel(true);
    };

    const fecharModal = () => {
        setModalVisible(false);
        setConfirmDel(false);
    };

    if (loading) {
        return <ActivityIndicator size="large" />;
    }

    return (
        <View style={styles.container}>
            {/* Botão para cadastrar no topo */}
            <TouchableOpacity
                style={styles.cadastroButton}
                onPress={() => navigation.navigate('UsuáriosCriar')}
                testID="botao-cadastrar-novo"
            >
                <Text style={styles.cadastroButtonText}>Cadastrar Novo Usuário</Text>
            </TouchableOpacity>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                testID="modal-confirmacao"
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={{ fontSize: 20 }} testID="texto-modal">Você quer realmente excluir o registro?</Text>
                        <TouchableOpacity testID="botao-confirmar-remocao" onPress={delRegistro}>
                            <Text style={styles.button}>OK</Text>
                        </TouchableOpacity>
                        <TouchableOpacity testID="botao-cancelar-remocao" onPress={fecharModal}>
                            <Text style={styles.button}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <FlatList
                data={usuarios}
                keyExtractor={item => item.idusuario.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.nome}</Text>
                        <Text style={styles.email}>{item.email}</Text>
                        <Text style={styles.cpf}>{item.cpf}</Text>
                        <Text style={styles.telefone}>{item.telefone}</Text>

                        <TouchableOpacity
                            style={styles.editButton}
                            onPress={() => handleEditarUsuario(item)}
                            testID="botao-editar"
                        >
                            <Text style={styles.editButtonText}>Editar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => {
                                setModalVisible(true);
                                setIdUsuarioRem(item.idusuario);
                            }}
                            testID="botao-remover"
                        >
                            <Text style={styles.deleteButtonText}>Remover</Text>
                        </TouchableOpacity>

                        {usuarioEditando?.idusuario === item.idusuario && (
                            <View style={styles.editForm} testID="form-edicao">
                                <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>Editar Usuário</Text>
                                <TextInput
                                    style={styles.input}
                                    value={nomeEdit}
                                    onChangeText={setNomeEdit}
                                    placeholder="Nome"
                                    testID="input-nome-edit"
                                />
                                <TextInput
                                    style={styles.input}
                                    value={emailEdit}
                                    onChangeText={setEmailEdit}
                                    placeholder="Email"
                                    testID="input-email-edit"
                                />
                                <TextInput
                                    style={styles.input}
                                    value={cpfEdit}
                                    onChangeText={setCpfEdit}
                                    placeholder="CPF"
                                    testID="input-cpf-edit"
                                />
                                <TextInput
                                    style={styles.input}
                                    value={telefoneEdit}
                                    onChangeText={setTelefoneEdit}
                                    placeholder="Telefone"
                                    testID="input-telefone-edit"
                                />
                                <TextInput
                                    style={styles.input}
                                    value={senhaEdit}
                                    onChangeText={setSenhaEdit}
                                    placeholder="Senha"
                                    secureTextEntry
                                    testID="input-senha-edit"
                                />
                                <TouchableOpacity style={styles.saveButton} onPress={salvarEdicao} testID="botao-salvar-edicao">
                                    <Text style={styles.saveButtonText}>Salvar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setUsuarioEditando(null)}>
                                    <Text style={{ color: 'red', marginTop: 8 }}>Cancelar</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    modalContent: {
        padding: 30,
        backgroundColor: 'white',
        alignItems: 'center',
        borderRadius: 8,
    },
    button: {
        color: '#1a73e8',
        fontWeight: 'bold',
        fontSize: 16,
        marginTop: 12,
    },
    item: { marginBottom: 12, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 8 },
    name: { fontWeight: 'bold', fontSize: 16 },
    email: { color: '#555' },
    cpf: { color: '#555' },
    telefone: { color: '#555' },
    editButton: {
        marginTop: 8,
        backgroundColor: '#1a73e8',
        padding: 8,
        borderRadius: 5,
        alignSelf: 'flex-start',
    },
    editButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    deleteButton: {
        marginTop: 8,
        backgroundColor: '#e53935',
        padding: 8,
        borderRadius: 5,
        alignSelf: 'flex-start',
    },
    deleteButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    editForm: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginTop: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 8,
        marginBottom: 8,
    },
    saveButton: {
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    cadastroButton: {
        backgroundColor: '#1a73e8',
        padding: 12,
        borderRadius: 6,
        marginBottom: 20,
        alignItems: 'center',
    },
    cadastroButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default ListaUsuarios;
