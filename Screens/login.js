import { useState, useEffect } from "react";
import { Text, View, StyleSheet, TextInput, Button } from "react-native";


import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({ navigation }) {

    const [nome, setNome] = useState('')
    const [senha, setSenha] = useState('')

    const salvarPessoa = async () => {
        const pessoa ={
            nome: nome,
            senha: senha
        }
        try {
            const value = JSON.stringify(pessoa)
            await AsyncStorage.setItem('@pessoa', value);
            setNome('')
            setSenha('')
            // navigation.navigate("Home")
            navigation.navigate("Permissão")
        }
        catch(error) {
            console.log(error)
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tela de Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Nome"
                value={nome}
                onChangeText={setNome}/>
            <TextInput
                style={styles.input}
                placeholder="Senha"
                secureTextEntry={true}
                value={senha}
                onChangeText={setSenha}/>
            <View style={styles.buttonContainer}>
                <View style={styles.button}>
                    <Button title="Salvar dados" onPress={salvarPessoa}></Button>
                </View>
                <View style={styles.button}>
                    <Button title="Deletar dados"></Button>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 2, // sombra Android
  },
  buttonContainer: {
    width: "100%",
    marginTop: 10,
  },
  button: {
    marginBottom: 10,
    borderRadius: 8,
    overflow: "hidden",
  },
});