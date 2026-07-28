import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { supabase } from '../utils/supabase';

type HomeScreenProps = {
  navigation: any;
};

type Note = {
  id: number;
  titre: string;
  contenu: string | null;
  cree_le: string;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const { data, error } = await supabase.from('notes').select();
      if (error) throw error;
      setNotes(data);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de récupérer les notes.');
    } finally {
      setLoading(false);
    }
  };

  const addNote = async () => {
    if (!titre || !contenu) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{ titre, contenu }]);
      if (error) throw error;
      setTitre('');
      setContenu('');
      fetchNotes();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'ajouter la note.');
    }
  };

  const deleteNote = async (id: number) => {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchNotes();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de supprimer la note.');
    }
  };

const renderItem = ({ item }: { item: Note }) => (
    <TouchableOpacity 
    style={styles.card}
    onPress={() => navigation.navigate('Detail', { note: item } as any)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.titre}</Text>
        <TouchableOpacity onPress={() => deleteNote(item.id)}>
          <Text style={styles.deleteText}>Supprimer</Text>
        </TouchableOpacity>
      </View>
      {item.contenu ? (
        <Text style={styles.cardContent} numberOfLines={2}>
          {item.contenu}
        </Text>
      ) : null}
      <Text style={styles.cardDate}>
        {new Date(item.cree_le).toLocaleDateString('fr-FR')}
      </Text>
    </TouchableOpacity>
  );

  useEffect(() => {
    fetchNotes();
  }, []);

return (
    <SafeAreaProvider style={styles.container}>

      {/* Formulaire d'ajout */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Titre de la note"
          value={titre}
          onChangeText={setTitre}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Contenu..."
          value={contenu}
          onChangeText={setContenu}
          multiline
          numberOfLines={3}
        />
        <TouchableOpacity style={styles.button} onPress={addNote}>
          <Text style={styles.buttonText}>Ajouter la note</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des notes */}
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Aucune note pour le moment.</Text>
          }
        />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  formContainer: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2, // Ombre sur Android
    shadowColor: '#000', // Ombre sur iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  deleteText: {
    color: '#FF3B30',
    fontWeight: '500',
  },
  cardContent: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  cardDate: {
    fontSize: 11,
    color: '#AAA',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
  },
});