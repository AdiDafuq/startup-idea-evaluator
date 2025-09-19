import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, FlatList, Share, StyleSheet, Switch, Text, View } from 'react-native';
import Toast from 'react-native-root-toast';

export default function IdeasScreen() {
  const [ideas, setIdeas] = useState<any[]>([]);
  const [expandedIndexes, setExpandedIndexes] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<'votes' | 'rating'>('votes');
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchIdeas = async () => {
      const stored = await AsyncStorage.getItem('ideas');
      setIdeas(stored ? JSON.parse(stored) : []);
    };
    fetchIdeas();
  }, []);

  const handleUpvote = async (index: number) => {
    const updated = [...ideas];
    updated[index].votes += 1;
    setIdeas(updated);
    await AsyncStorage.setItem('ideas', JSON.stringify(updated));
    Toast.show(`Upvoted ${updated[index].name}!`, { duration: Toast.durations.SHORT });
  };

  const toggleExpand = (index: number) => {
    if (expandedIndexes.includes(index)) {
      setExpandedIndexes(expandedIndexes.filter(i => i !== index));
    } else {
      setExpandedIndexes([...expandedIndexes, index]);
    }
  };

  const handleShare = async (idea: any) => {
    try {
      await Share.share({
        message: `Check out this startup idea!\n\n${idea.name}\n${idea.tagline}\nRating: ${idea.rating}\nDescription: ${idea.description}`
      });
    } catch (error) {
      Toast.show('Error sharing idea', { duration: Toast.durations.SHORT });
    }
  };

  const sortedIdeas = [...ideas].sort((a, b) => b[sortBy] - a[sortBy]);
  const styles = createStyles(darkMode);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }}>
        <Text style={styles.heading}>💡 Submitted Ideas</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.text}>Dark</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      <View style={styles.sortContainer}>
        <Button title="Sort by Votes" onPress={() => setSortBy('votes')} color={darkMode ? '#bb86fc' : undefined} />
        <Button title="Sort by Rating" onPress={() => setSortBy('rating')} color={darkMode ? '#bb86fc' : undefined} />
        <Button title="Leaderboard" onPress={() => router.push(`/leaderboard`)} color={darkMode ? '#bb86fc' : undefined} />
      </View>

      <FlatList
        data={sortedIdeas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name} ({item.rating}⭐)</Text>
            <Text style={styles.tagline}>{item.tagline}</Text>

            <Text numberOfLines={expandedIndexes.includes(index) ? undefined : 2}>
              {item.description}
            </Text>
            <Button
              title={expandedIndexes.includes(index) ? "Read Less" : "Read More"}
              onPress={() => toggleExpand(index)}
              color={darkMode ? '#bb86fc' : undefined}
            />

            <Text style={styles.text}>Votes: {item.votes}</Text>
            <Button title="Upvote" onPress={() => handleUpvote(index)} color={darkMode ? '#bb86fc' : undefined} />
            <Button title="Share" onPress={() => handleShare(item)} color={darkMode ? '#03dac6' : undefined} />
          </View>
        )}
      />
    </View>
  );
}

const createStyles = (darkMode: boolean) =>
  StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: darkMode ? '#121212' : '#fff' },
    heading: { fontSize: 20, fontWeight: 'bold', color: darkMode ? '#fff' : '#000' },
    sortContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
    card: {
      padding: 15,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: darkMode ? '#444' : '#ccc',
      borderRadius: 8,
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    name: { fontWeight: 'bold', fontSize: 16, color: darkMode ? '#fff' : '#000' },
    tagline: { fontStyle: 'italic', marginBottom: 5, color: darkMode ? '#ddd' : '#555' },
    text: { color: darkMode ? '#fff' : '#000' },
  });
