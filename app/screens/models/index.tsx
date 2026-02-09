import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import ModelList from '../../../components/models/ModelList';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export default function ModelsScreen() {
  const router = useRouter();

  const handleSelectModel = (modelId: string) => {
    router.push(`/screens/chat?model=${modelId}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Model</Text>
      <ModelList onSelectModel={handleSelectModel} />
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
