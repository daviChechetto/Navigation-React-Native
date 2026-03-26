import React, { useState } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { Button, Text, PaperProvider } from 'react-native-paper';

export default function App() {
	const [visor, setVisor] = useState('');
	const [conta, setConta] = useState('');

	const clicarBotao = (valor) => {
		if (valor === '=') {
			try {
				setConta(eval(visor).toString());
			} catch (e) {
				setConta('Erro');
			}
		} else if (valor === 'C') {
			setVisor('');
			setConta('');
		} else {
			setVisor(visor + valor);
		}
	};

	return (
		<PaperProvider>
			<SafeAreaView style={styles.container}>
				<View style={styles.visorContainer}>
					<Text style={styles.textoVisor}>{visor || '0'}</Text>
					<Text style={styles.textoResultado}>{conta}</Text>
				</View>

				<View style={styles.botoesContainer}>
					<View style={styles.linha}>
						<Button mode="contained" buttonColor="#ff4d4d" onPress={() => clicarBotao('C')} style={styles.botaoLargo}>C</Button>
						<Button mode="contained" buttonColor="#f0ad4e" onPress={() => clicarBotao('/')} style={styles.botao}>/</Button>
					</View>

					<View style={styles.linha}>
						<Button mode="outlined" onPress={() => clicarBotao('7')} style={styles.botao}>7</Button>
						<Button mode="outlined" onPress={() => clicarBotao('8')} style={styles.botao}>8</Button>
						<Button mode="outlined" onPress={() => clicarBotao('9')} style={styles.botao}>9</Button>
						<Button mode="contained" buttonColor="#f0ad4e" onPress={() => clicarBotao('*')} style={styles.botao}>*</Button>
					</View>

					<View style={styles.linha}>
						<Button mode="outlined" onPress={() => clicarBotao('4')} style={styles.botao}>4</Button>
						<Button mode="outlined" onPress={() => clicarBotao('5')} style={styles.botao}>5</Button>
						<Button mode="outlined" onPress={() => clicarBotao('6')} style={styles.botao}>6</Button>
						<Button mode="contained" buttonColor="#f0ad4e" onPress={() => clicarBotao('-')} style={styles.botao}>-</Button>
					</View>

					<View style={styles.linha}>
						<Button mode="outlined" onPress={() => clicarBotao('1')} style={styles.botao}>1</Button>
						<Button mode="outlined" onPress={() => clicarBotao('2')} style={styles.botao}>2</Button>
						<Button mode="outlined" onPress={() => clicarBotao('3')} style={styles.botao}>3</Button>
						<Button mode="contained" buttonColor="#f0ad4e" onPress={() => clicarBotao('+')} style={styles.botao}>+</Button>
					</View>

					<View style={styles.linha}>
						<Button mode="outlined" onPress={() => clicarBotao('0')} style={styles.botaoLargo}>0</Button>
						<Button mode="outlined" onPress={() => clicarBotao('.')} style={styles.botao}>.</Button>
						<Button mode="contained" buttonColor="#5cb85c" onPress={() => clicarBotao('=')} style={styles.botao}>=</Button>
					</View>
				</View>
			</SafeAreaView>
		</PaperProvider>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f5f5f5',
		justifyContent: 'center',
		padding: 20,
	},
	visorContainer: {
		backgroundColor: '#fff',
		padding: 20,
		borderRadius: 10,
		marginBottom: 20,
		borderWidth: 2,
		borderColor: '#ddd',
		alignItems: 'flex-end',
	},
	textoVisor: {
		fontSize: 30,
		color: '#333',
	},
	textoResultado: {
		fontSize: 40,
		fontWeight: 'bold',
		color: '#000',
		marginTop: 10,
	},
	botoesContainer: {
		gap: 10,
	},
	linha: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginBottom: 10,
	},
	botao: {
		flex: 1,
		marginHorizontal: 5,
		height: 50,
		justifyContent: 'center',
	},
	botaoLargo: {
		flex: 2,
		marginHorizontal: 5,
		height: 50,
		justifyContent: 'center',
	},
});