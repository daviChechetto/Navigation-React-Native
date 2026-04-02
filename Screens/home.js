import {View, Text, Button} from 'react-native'

export default function HomeScreen({navigation}) {

    
    const [nomeSalvo, setNomeSalvo] = useState(null)

    const buscarPessoa = async () => {
        try {
            const value = await AsyncStorage.getItem('@pessoa');

            if (value != null) {
                const pessoa = JSON.parse(value)
                setNomeSalvo(pessoa)
            }
        }
        catch(error) {
            console.log(error)
        }
    }
    useEffect(() => {
        buscarPessoa();
    }, [])


    return(
        <View>
            <Text>Olá, {nomeSalvo}! Odiando sua vida hoje?</Text>
            <Button title='Ir para Detalhes' onPress={() => navigation.navigate("Details")}/>
        </View>
    )
}