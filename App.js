import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SectionList,
  SafeAreaView,
  TextInput,
} from "react-native";

const formatData = (names) => {
  const map = names.reduce((acc, name) => {
    const char = name[0].toUpperCase();
    if (!acc[char]) acc[char] = [];
    acc[char].push(name);
    return acc;
  }, {});

  return Object.keys(map)
    .sort()
    .map((letter) => ({
      title: letter,
      data: map[letter].sort(),
    }));
};

const ALL_CONTACTS = [
  "Atef Tamer",
  "Amira",
  "Ben Ten",
  "Christen",
  "Dany phentom",
  "Tamer Atef",
  "Hossain",
  "Tasneem",
  "Rowan Tamer",
  "Menna",
];

const PhoneBook = () => {
  const [searchText, setSearchText] = useState("");

  const filteredNames = ALL_CONTACTS.filter((name) =>
    name.toLowerCase().includes(searchText.toLowerCase()),
  );

  const sections = formatData(filteredNames);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts..."
          value={searchText}
          onChangeText={setSearchText}
          clearButtonMode="while-editing"
        />
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nameText}>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No contacts found</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  searchContainer: {
    padding: 10,
    backgroundColor: "#f2f2f2",
  },
  searchInput: {
    height: 40,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  item: {
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    backgroundColor: "#eee",
    paddingVertical: 4,
    paddingHorizontal: 15,
  },
  nameText: { fontSize: 16 },
  emptyText: { textAlign: "center", marginTop: 20, color: "#999" },
});

export default PhoneBook;
