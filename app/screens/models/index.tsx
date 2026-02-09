import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ModelList, { Model } from '../../components/models/ModelList';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

const modelsData: Model[] = [
  { name: 'Llama-3-8B-Instruct-q4f32', quantization: 'q4f32', size: '4.7 GB', useCase: 'General purpose' },
  { name: 'Mistral-7B-Instruct-v0.1-q4f16_1', quantization: 'q4f16_1', size: '4.1 GB', useCase: 'General purpose' },
  // Add more models as needed
];

export default function ModelsScreen() {
  const [selectedModel, setSelectedModel] = useState('Llama-3-8B-Instruct-q4f32');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Model</Text>
      <ModelList
        models={modelsData}
        selectedModel={selectedModel}
        onSelectModel={setSelectedModel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
  },
  title: {
    ...typography.title,
    padding: 10,
  },
});
