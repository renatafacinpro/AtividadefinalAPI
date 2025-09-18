
import React, { useState } from 'react';
import {
  Button,
  TextInput,
  Image,
  Alert,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

import { ThemedView } from '@/components/themed-view';
import { useForm } from '../context/FormContext';
import { Colors } from '@/constants/theme';

export default function Tela1() {
  const { setFormData } = useForm();
  const colorScheme = useColorScheme() ?? 'light';

  const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cep, setCep] = useState('');
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
  });

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleCepSearch = async () => {
    if (cep.replace(/\D/g, '').length !== 8) {
      Alert.alert('Erro', 'CEP inválido. Deve conter 8 dígitos.');
      return;
    }
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (data.erro) {
        Alert.alert('Erro', 'CEP não encontrado.');
      } else {
        // A mágica do auto-preenchimento acontece aqui!
        // Atualizamos o estado com os dados da API.
        setAddress({
          street: data.logradouro,
          city: data.localidade,
          state: data.uf,
        });
      }
    } catch (error) {
      Alert.alert('Erro', 'Falha ao buscar CEP.');
    }
  };

  const handleSubmit = () => {
    if (!image || !name || !email || !phone || !address.street) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setFormData({
      image,
      name,
      email,
      phone,
      address: {
        cep,
        street: address.street,
        city: address.city,
        state: address.state,
      },
    });

    router.push('/(tabs)/tela2');
  };

  // Estilos dinâmicos baseados no tema (cores)
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
    },
    input: {
      borderWidth: 1,
      padding: 10,
      marginBottom: 10,
      borderRadius: 5,
      // Define as cores com base no tema!
      borderColor: Colors[colorScheme].gray,
      color: Colors[colorScheme].text,
    },
    image: {
      width: 100,
      height: 100,
      marginVertical: 10,
      alignSelf: 'center',
      borderRadius: 5,
    },
  });

  return (
    <ScrollView>
      <ThemedView style={styles.container}>
        <Button title="Selecionar Imagem" onPress={pickImage} />
        {image && <Image source={{ uri: image }} style={styles.image} />}
        
        <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} placeholderTextColor={Colors[colorScheme].gray} />
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" placeholderTextColor={Colors[colorScheme].gray} />
        <TextInput placeholder="Celular" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" placeholderTextColor={Colors[colorScheme].gray} />
        <TextInput placeholder="CEP" value={cep} onChangeText={setCep} style={styles.input} keyboardType="numeric" onEndEditing={handleCepSearch} placeholderTextColor={Colors[colorScheme].gray}/>
        
        {/* Estes campos agora serão preenchidos automaticamente */}
        <TextInput placeholder="Rua" value={address.street} onChangeText={(text) => setAddress({...address, street: text})} style={styles.input} placeholderTextColor={Colors[colorScheme].gray} />
        <TextInput placeholder="Cidade" value={address.city} onChangeText={(text) => setAddress({...address, city: text})} style={styles.input} placeholderTextColor={Colors[colorScheme].gray} />
        <TextInput placeholder="Estado" value={address.state} onChangeText={(text) => setAddress({...address, state: text})} style={styles.input} placeholderTextColor={Colors[colorScheme].gray} />
        
        <Button title="Enviar" onPress={handleSubmit} />
      </ThemedView>
    </ScrollView>
  );
}
