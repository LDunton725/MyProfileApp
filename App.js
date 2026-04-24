import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  Pressable,
  TextInput,
  StyleSheet,
} from 'react-native';

export default function App() {
  // User profile state
  const [user, setUser] = useState({
    name: 'Sarah Chen',
    bio: 'Product Designer | Coffee Lover | Building amazing apps every day.',
    avatar: 'https://i.pravatar.cc/300',
    email: 'sarah@example.com',
    location: 'San Francisco, CA',
    jobTitle: 'Senior Product Designer',
  });

  // Like state
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(342);

  // Follow state
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(1250);

  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);
  const [tempBio, setTempBio] = useState(user.bio);

  // Interests state
  const [interests, setInterests] = useState([
    { id: '1', name: 'JavaScript', selected: false },
    { id: '2', name: 'React Native', selected: true },
    { id: '3', name: 'UI Design', selected: false },
    { id: '4', name: 'Gaming', selected: false },
    { id: '5', name: 'Coffee', selected: true },
  ]);

  // Derived data
  const selectedInterestCount = interests.filter(i => i.selected).length;

  // Handle like button
  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  // Handle follow button
  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowerCount(isFollowing ? followerCount - 1 : followerCount + 1);
  };

  // Save edited profile
  const handleSave = () => {
    setUser({ ...user, name: tempName, bio: tempBio });
    setIsEditing(false);
  };

  // Toggle interests
  const toggleInterest = id => {
    setInterests(
      interests.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Image */}
      <Image source={{ uri: user.avatar }} style={styles.avatar} />

      {/* Editable Profile Section */}
      {isEditing ? (
        <View>
          <TextInput
            style={styles.input}
            value={tempName}
            onChangeText={setTempName}
            placeholder="Enter name"
          />

          <TextInput
            style={styles.input}
            value={tempBio}
            onChangeText={setTempBio}
            placeholder="Enter bio"
            multiline={true}
          />

          <Pressable style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Save</Text>
          </Pressable>
        </View>
      ) : (
        <View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.bio}>{user.bio}</Text>

          <Pressable
            style={styles.button}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </Pressable>
        </View>
      )}

      {/* Profile Info */}
      <Text style={styles.info}>Email: {user.email}</Text>
      <Text style={styles.info}>Location: {user.location}</Text>
      <Text style={styles.info}>Job: {user.jobTitle}</Text>

      {/* Like Button */}
      <Pressable style={styles.button} onPress={handleLike}>
        <Text style={styles.buttonText}>
          {isLiked ? '❤️' : '♡'} {likeCount} Likes
        </Text>
      </Pressable>

      {/* Follow Button */}
      <Pressable style={styles.button} onPress={handleFollow}>
        <Text style={styles.buttonText}>
          {isFollowing ? 'Following' : 'Follow'} ({followerCount})
        </Text>
      </Pressable>

      {/* Interests Section */}
      <Text style={styles.sectionTitle}>Interests</Text>

      <FlatList
        data={interests}
        scrollEnabled={false}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.interestItem,
              item.selected && styles.selectedInterest,
            ]}
            onPress={() => toggleInterest(item.id)}
          >
            <Text>{item.name}</Text>
          </Pressable>
        )}
      />

      {/* Stats Section */}
      <Text style={styles.sectionTitle}>Stats</Text>
      <Text style={styles.info}>
        Selected Interests: {selectedInterestCount}
      </Text>
      <Text style={styles.info}>Followers: {followerCount}</Text>
      <Text style={styles.info}>Likes: {likeCount}</Text>

      {/* Footer */}
      <Text style={styles.footer}>© 2026 Social Profile App</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  bio: {
    textAlign: 'center',
    marginBottom: 10,
  },
  info: {
    fontSize: 16,
    marginVertical: 4,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },
  interestItem: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#ddd',
    borderRadius: 20,
  },
  selectedInterest: {
    backgroundColor: '#90EE90',
  },
  footer: {
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
});