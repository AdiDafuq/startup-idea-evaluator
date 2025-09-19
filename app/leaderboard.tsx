import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Switch, Text, View } from 'react-native';

export default function LeaderboardScreen() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const fetchIdeas = async () => {
      const stored = await AsyncStorage.getItem('ideas');
      const ideasData = stored ? JSON.parse(stored) : [];
      const sorted = ideasData.sort((a: any, b: any) => b.votes - a.votes);
      setIdeas(sorted.slice(0, 5)); // top 5
    };
    fetchIdeas();
  }, []);

  const getBadge = (index: number) => {
    switch (index) {
      case 0: return '🥇';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '';
    }
  };

  const styles = createStyles(darkMode);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <Text style={styles.heading}>🏆 Leaderboard - Top 5 Ideas</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.text}>Dark</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <FlatList
        data={ideas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{getBadge(index)} {item.name} ({item.rating}⭐)</Text>
            <Text style={styles.tagline}>{item.tagline}</Text>
            <Text numberOfLines={2} style={styles.text}>{item.description}</Text>
            <Text style={styles.text}>Votes: {item.votes}</Text>
          </View>
        )}
      />
    </View>
  );
}

const createStyles = (darkMode: boolean) =>
  StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: darkMode ? '#121212' : '#fff' },
    heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: darkMode ? '#fff' : '#000' },
    card: {
      padding: 15,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: darkMode ? '#444' : '#6200ee',
      borderRadius: 8,
      backgroundColor: darkMode ? '#1e1e1e' : '#f0f0ff',
    },
    name: { fontWeight: 'bold', fontSize: 16, marginBottom: 5, color: darkMode ? '#fff' : '#000' },
    tagline: { fontStyle: 'italic', marginBottom: 5, color: darkMode ? '#ddd' : '#555' },
    text: { color: darkMode ? '#fff' : '#000' },
  });
