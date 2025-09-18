
import React from 'react';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useForm } from '../context/FormContext';
import { Image, ScrollView } from 'react-native'; // 1. Importar ScrollView

export default function Tela2() {
  const { formData } = useForm();

  if (!formData) {
    return (
      <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ThemedText>Nenhum dado para exibir.</ThemedText>
      </ThemedView>
    );
  }

  return (
    // 2. Envolver o conteúdo com ScrollView
    <ScrollView>
      <ThemedView style={{ flex: 1, padding: 20 }}>
        {formData.image && <Image source={{ uri: formData.image }} style={{ width: 100, height: 100, marginBottom: 10 }} />}
        <ThemedText>Nome: {formData.name}</ThemedText>
        <ThemedText>Email: {formData.email}</ThemedText>
        <ThemedText>Celular: {formData.phone}</ThemedText>
        <ThemedView style={{marginTop: 20}}>
          <ThemedText style={{fontWeight: 'bold'}}>Localização</ThemedText>
          <ThemedText>Rua: {formData.address.street}</ThemedText>
          <ThemedText>Cidade: {formData.address.city}</ThemedText>
          <ThemedText>Estado: {formData.address.state}</ThemedText>
          <ThemedText>CEP: {formData.address.cep}</ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}
