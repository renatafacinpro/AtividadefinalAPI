import React, { useState } from 'react';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { ScrollView } from 'react-native'; // 1. Importar ScrollView

export default function Tela3() {
  return (
    // 2. Envolver o conteúdo com ScrollView
    <ScrollView>
      <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 20 }}>
        <ThemedText>Esta é a Tela 3</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}