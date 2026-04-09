import {View, Text} from 'react-native';
import {useState, useEffect} from 'react';
import { Camera } from 'expo-camera';

export default function Permission() {

    const [permissao, setPermissao] = useState(null);

    useEffect(() => {
        pedirPermissao();
    }, [])

    const pedirPermissao = async () => {
        const {status} = await Camera.requestCameraPermissionsAsync();
        setPermissao(status == 'granted')
    }

    if (permissao == null) return <Text>Pedindo Permissão!</Text>
    if (permissao == false) return <Text>Permissão negada!</Text>

    return(
        <View>
            <Text>Câmera liberada!</Text>
        </View>
    )
}