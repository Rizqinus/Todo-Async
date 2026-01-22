import { SafeAreaView } from "react-native-safe-area-context";
import { Text , TextInput, Button } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LocalStoragePage() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [kelas, setKelas] = useState('');
    const [Jurusan, setJurusan] = useState('');

    const storesave = async () => {
        await AsyncStorage.setItem('name', name);   
        await AsyncStorage.setItem('age', age);
        await AsyncStorage.setItem('kelas', kelas);
        await AsyncStorage.setItem('Jurusan', Jurusan);
    }


    const getData = async () => {
        const storedName = await AsyncStorage.getItem('name');
        const storedAge = await AsyncStorage.getItem('age');
        const storedClass = await AsyncStorage.getItem('kelas');
        const storedMajor = await AsyncStorage.getItem('Jurusan');
        if(storedName) {    
            setName(storedName);
            setAge(storedAge || '');
            setKelas(storedClass || '');
            setJurusan(storedMajor || '');

        }
    }

    const removeName = async () => {
        await AsyncStorage.removeItem('name');
        await AsyncStorage.removeItem('age');
        await AsyncStorage.removeItem('kelas');
        await AsyncStorage.removeItem('Jurusan');
        setName('');
        setAge('');
        setKelas('');
        setJurusan('');
    }

    useEffect(() => {
        getData();

    }, []);


    return (
        <SafeAreaView>
            <Text>Nama : - {name} </Text>
            <Text>Umur : - {age} </Text>
            <Text>Kelas : - {kelas} </Text>
            <Text>Jurusan : - {Jurusan} </Text>

            <TextInput placeholder="Masukkan Nama" onChangeText={setName} />
            <TextInput placeholder="Masukkan Umur" onChangeText={setAge} />
            <TextInput placeholder="Masukkan Kelas" onChangeText={setKelas} />
            <TextInput placeholder="Masukkan Jurusan" onChangeText={setJurusan} />


            <Button title="Simpan Nama" onPress={storesave} />
            <Button title="Hapus Nama" onPress={removeName} />
            <Button title="Ambil Nama" onPress={getData} />

        </SafeAreaView>
    );
}