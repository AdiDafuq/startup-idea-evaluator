import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import Toast from 'react-native-root-toast';

export default function HomeScreen() {
  const [startupName, setStartupName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!startupName || !tagline || !description) {
      Toast.show('Please fill all fields!', { duration: Toast.durations.SHORT });
      return;
    }

    const rating = Math.floor(Math.random() * 101);
    const newIdea = { name: startupName, tagline, description, rating, votes: 0 };

    const stored = await AsyncStorage.getItem('ideas');
    const ideas = stored ? JSON.parse(stored) : [];

    ideas.push(newIdea);
    await AsyncStorage.setItem('ideas', JSON.stringify(ideas));

    Toast.show(`Submitted! ${startupName} - Rating: ${rating}`, { duration: Toast.durations.SHORT });

    setStartupName('');
    setTagline('');
    setDescription('');

    router.push(`/ideas`);
  };

  const styles = createStyles(darkMode);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <Text style={styles.heading}>🚀 Submit Your Startup Idea</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.text}>Dark</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <TextInput style={styles.input} placeholder="Startup Name" value={startupName} onChangeText={setStartupName} />
      <TextInput style={styles.input} placeholder="Tagline" value={tagline} onChangeText={setTagline} />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Button title="Submit Idea" onPress={handleSubmit} color={darkMode ? '#bb86fc' : undefined} />
    </View>
  );
}

const createStyles = (darkMode: boolean) =>
  StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: darkMode ? '#121212' : '#fff' },
    heading: { fontSize: 20, fontWeight: 'bold', color: darkMode ? '#fff' : '#000' },
    input: {
      borderWidth: 1,
      borderColor: darkMode ? '#444' : '#ccc',
      padding: 10,
      marginBottom: 15,
      borderRadius: 5,
      color: darkMode ? '#fff' : '#000',
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    text: { color: darkMode ? '#fff' : '#000', marginRight: 5 },
  });
