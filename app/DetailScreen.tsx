import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

interface Note {
  titre: string;
  cree_le: string;
  contenu?: string | null;
}

type RootStackParamList = {
  Home: undefined;
  Detail: { note: Note };
};

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { note } = route.params as { note: Note };

  return (
    <SafeAreaProvider style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{note.titre}</Text>
        
        <Text style={styles.date}>
          Créée le {new Date(note.cree_le).toLocaleDateString('fr-FR')}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.body}>
          {note.contenu ? note.contenu : 'Aucun contenu pour cette note.'}
        </Text>

        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Retour à la liste</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#888',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
    marginVertical: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    marginBottom: 30,
  },
  backButton: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});