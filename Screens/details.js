import { View, Text } from 'react-native'
import { useState, useEffect } from "react";
// import { FlatList } from 'react-native/types_generated/index';


export default function DetailsScreen() {

	const [isLoading, setLoading] = useState(true);
	const [data, setData] = useState([]);
	
	const getMovies = async () => {
		try {
			const response = await fetch('https://reactnative.dev/movies.json');
			const json = await response.json();
			setData(json.movies); // O JSON da Apple tem uma chave chamada "movies"
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	};
	
	useEffect(() => {
		getMovies();
	}, []);
	
	return (
		<View>
			<Text>Tela Detalhes</Text>
			{isLoading ? (
				<ActivityIndicator />
			) : (
				<FlatList
					data={data}
					keyExtractor={Item => Item.id}
					renderItem={({ item }) => (
						<Text>{item.title} - {item.realeaseYear}</Text>
					)}
				/>
			)}
		</View>
	)
}