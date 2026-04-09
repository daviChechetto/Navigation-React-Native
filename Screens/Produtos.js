import { View, TextInput, Text, Button, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { useEffect, useState } from 'react'

import openDB from '../database/db'

const db = openDB();

export default function Produtos() {

	const [nome, setNome] = useState('');
	const [valor, setValor] = useState('');
	const [produtos, setProdutos] = useState([])

	const adicionarProdutos = async () => {
		try {
			await db.runAsync(
				'INSERT INTO produtos (name, valor) VALUES (? , ?)',
				[nome, parseFloat(valor)]
			)
			alert('adicionado!')
			setNome('')
			setValor('')

		} catch (e) {
			console.log(e)
		}
	}

	const carregarProdutos = async () => {
		try {
			const rows = await db.getAllAsync('SELECT * FROM produtos');
			setProdutos(rows)
			console.log(rows)
		} catch (e) {
			console.log(e)
		}
	}

	const deletarProdutos = async (id) => {
		try {
			await db.runAsync(
				'DELETE from produtos where id = ?', [id]
			)
			carregarProdutos();
		} catch (error) {
			console.log(error);
		}
	}

	useEffect(() => {
		carregarProdutos();
	}, [])

	return (
		<ScrollView contentContainerStyle={styles.content}>
			<Text style={styles.title}>Novo Produto</Text>

			<View style={styles.inputGroup}>
				<Text style={styles.label}>Nome</Text>
				<TextInput
					style={styles.input}
					placeholder='Ex: Notebook Gamer'
					placeholderTextColor="#999"
					value={nome}
					onChangeText={setNome}
				/>
			</View>

			<View style={styles.inputGroup}>
				<Text style={styles.label}>Preço (R$)</Text>
				<TextInput
					style={styles.input}
					placeholder='0,00'
					placeholderTextColor="#999"
					keyboardType="numeric"
					value={valor}
					onChangeText={setValor}
				/>
			</View>

			<TouchableOpacity
				style={styles.button}
				activeOpacity={0.7}
				onPress={adicionarProdutos}
			>
				<Text style={styles.buttonText}>Adicionar Produto</Text>
			</TouchableOpacity>

			{produtos.map((item) => (
				<View key={item.id}>
					<Text>{item.name}</Text>
					<Text>{item.valor}</Text>
					<TouchableOpacity
						style={styles.button}
						activeOpacity={0.7}
						onPress={() => deletarProdutos(item.id)}
					>
						<Text style={styles.buttonText}>Deletar</Text>
					</TouchableOpacity>
				</View>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { padding: 20 },
    title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, color: '#333' },
    form: { marginBottom: 30 },
    input: { 
        borderWidth: 1, 
        borderColor: '#ddd', 
        padding: 12, 
        borderRadius: 8, 
        marginBottom: 10,
        fontSize: 16
    },
    button: { 
        backgroundColor: '#007AFF', 
        padding: 15, 
        borderRadius: 8, 
        alignItems: 'center' 
    },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    listContainer: { marginTop: 10 },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#eee'
    },
    cardName: { fontSize: 18, fontWeight: '500' },
    cardPrice: { color: '#666', marginTop: 4 },
    deleteBtn: { backgroundColor: '#ff3b30', padding: 8, borderRadius: 6 },
    deleteText: { color: '#fff', fontWeight: 'bold', fontSize: 12 }
});