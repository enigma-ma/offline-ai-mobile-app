import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Model, ModelService } from '../../../services/management/ModelService';
import { useRouter } from 'expo-router';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export default function ModelManagementScreen() {
  const [models, setModels] = useState<Model[]>([]);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchModels = async () => {
      const availableModels = await ModelService.getAvailableModels();
      const currentlySelected = await ModelService.getSelectedModel();
      setModels(availableModels);
      setSelectedModel(currentlySelected);
    };

    fetchModels();
  }, []);

  const handleSelectModel = async (model: Model) => {
    await ModelService.setSelectedModel(model.id);
    setSelectedModel(model.id);
    Alert.alert('Model Selected', `${model.name} is now the active model.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  const renderModelItem = ({ item }: { item: Model }) => (
    <View style={styles.modelItemContainer}>
      <View style={styles.modelInfo}>
        <Text style={styles.modelName}>{item.name}</Text>
        <Text style={styles.modelDescription}>{item.description}</Text>
        <Text style={styles.modelSize}>Size: {item.size}</Text>
      </View>
      <TouchableOpacity 
        style={[styles.selectButton, selectedModel === item.id && styles.selectedButton]} 
        onPress={() => handleSelectModel(item)}>
        <Text style={styles.selectButtonText}>{selectedModel === item.id ? 'Selected' : 'Select'}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Model Management</Text>
      <FlatList
        data={models}
        renderItem={renderModelItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.h1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
  modelItemContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  modelInfo: {
    flex: 1,
  },
  modelName: {
    ...typography.subtitle,
    color: colors.textPrimary,
  },
  modelDescription: {
    ...typography.body,
    color: colors.textSecondary,
    marginVertical: 4,
  },
  modelSize: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  selectButton: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  selectedButton: {
    backgroundColor: colors.secondary,
  },
  selectButtonText: {
    color: colors.white,
    ...typography.button,
  },
});
