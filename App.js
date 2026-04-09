import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack'; // Certifique-se de ter essa lib
import { createBottomTapNavigator } from '@react-navigation/bottom-tabs'; // Certifique-se de ter essa lib

import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';

import HomeScreen from './Screens/home';
import DetailsScreen from './Screens/details';
import Login from './Screens/login';
import Produtos from './Screens/Produtos';
import Permission from './Screens/permission';

const Stack = createStackNavigator();
// const Tab = createBottomTapNavigator();

export default function App() {
	return (
		// <NavigationContainer>
		// 	<Tab.Navigator initialRouteName="Home">
		// 		<Tab.Screen name="Home" component={HomeScreen} />
		// 		<Tab.Screen name="Details" component={DetailsScreen} />
		// 	</Tab.Navigator>
		// 	<StatusBar style="auto"/>
		// </NavigationContainer>

		<NavigationContainer style={styles}>
			<Stack.Navigator initialRouteName="Login">
			{/* <Stack.Navigator initialRouteName="Produtos"> */}
				<Stack.Screen name='Login' component={Login}/>
				<Stack.Screen name='Produtos' component={Produtos}/>
				<Stack.Screen name="Home" component={HomeScreen} />
				<Stack.Screen name="Details" component={DetailsScreen} />
				<Stack.Screen name="Permissão" component={Permission} />
			</Stack.Navigator>
			<StatusBar style="auto" />
		</NavigationContainer>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
		alignItems: 'center',
		justifyContent: 'center',
	},
});