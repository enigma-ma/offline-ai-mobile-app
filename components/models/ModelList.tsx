import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export interface Model {
  name: string;
  quantization: string;
  size: string;
  useCase: string;
}

interface ModelListProps {
  models: Model[];
  selectedModel: string;
  onSelectModel: (modelName: string) => void;
}

export default function ModelList({ models, selectedModel, onSelectModel }: ModelListProps) {
  const renderItem = ({ item }: { item: Model }) => {
    const isSelected = item.name === selectedModel;
    return (
      <TouchableOpacity
        style={[styles.itemContainer, isSelected && styles.selectedItem]}
        onPress={() => onSelectModel(item.name)}
      >
        <Text style={isSelected ? styles.selectedItemTitle : styles.itemTitle}>
          {item.name}
        </Text>
        <Text style={styles.itemDetails}>
          {item.quantization} - {item.size} - {item.useCase}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={models}
      renderItem={renderItem}
      keyExtractor={(item) => item.name}
      contentContainerStyle={styles.listContainer}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  itemContainer: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: colors.white,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedItem: {
    backgroundColor: colors.secondary,
    borderColor: colors.primary,
  },
  itemTitle: {
    ...typography.subtitle,
  },
  selectedItemTitle: {
    ...typography.subtitle,
    color: colors.primary,
  },
  itemDetails: {
    ...typography.caption,
    marginTop: 5,
  },
});
