import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

const STORAGE_KEY = "@todo_list";

export default function TodoListScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  const textColor = useThemeColor({}, "text");
  const backgroundColor = useThemeColor({}, "background");

  // Load todos from AsyncStorage when app starts
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setTodos(JSON.parse(data));
      }
      setLoading(false);
    } catch (error) {
      Alert.alert("Error", "Gagal memuat todo list");
      setLoading(false);
    }
  };

  const saveTodos = async (newTodos: Todo[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTodos));
      setTodos(newTodos);
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan todo");
    }
  };

  const addTodo = () => {
    if (inputValue.trim() === "") {
      Alert.alert("Peringatan", "Masukkan teks todo terlebih dahulu");
      return;
    }

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    const newTodos = [newTodo, ...todos];
    saveTodos(newTodos);
    setInputValue("");
  };

  const toggleTodo = (id: string) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    saveTodos(newTodos);
  };

  const deleteTodo = (id: string) => {
    Alert.alert("Konfirmasi", "Hapus todo ini?", [
      { text: "Batal", onPress: () => {}, style: "cancel" },
      {
        text: "Hapus",
        onPress: () => {
          const newTodos = todos.filter((todo) => todo.id !== id);
          saveTodos(newTodos);
        },
        style: "destructive",
      },
    ]);
  };

  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View style={[styles.todoItem, { borderColor: textColor }]}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => toggleTodo(item.id)}
      >
        <ThemedText
          style={[styles.checkboxText, item.completed && { color: "#4CAF50" }]}
        >
          {item.completed ? "✓" : "○"}
        </ThemedText>
      </TouchableOpacity>
      <ThemedText
        style={[
          styles.todoText,
          item.completed && {
            textDecorationLine: "line-through",
            opacity: 0.5,
          },
        ]}
      >
        {item.text}
      </ThemedText>
      <TouchableOpacity
        style={styles.deleteButtonContainer}
        onPress={() => deleteTodo(item.id)}
      >
        <ThemedText style={styles.deleteButton}>Delete</ThemedText>
      </TouchableOpacity>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">My Todo List</ThemedText>
        <ThemedText style={styles.subtitle}>{todos.length} tasks</ThemedText>
      </ThemedView>

      <ThemedView style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            {
              color: textColor,
              borderColor: textColor,
            },
          ]}
          placeholder="Add a new todo..."
          placeholderTextColor={textColor}
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={addTodo}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <ThemedText style={styles.addButtonText}>Add</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {loading ? (
        <ThemedText style={styles.loadingText}>Loading...</ThemedText>
      ) : todos.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>No todos yet!</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Add one to get started
          </ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    marginBottom: 24,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: "center",
  },
  addButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 8,
    gap: 12,
  },
  checkbox: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  todoText: {
    flex: 1,
    fontSize: 16,
  },
  deleteButtonContainer: {
    backgroundColor: "#F44336",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 60,
  },
  deleteButton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    opacity: 0.6,
  },
  loadingText: {
    textAlign: "center",
    marginTop: 20,
  },
});
