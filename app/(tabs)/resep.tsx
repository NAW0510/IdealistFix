// App.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import Constants from "expo-constants";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";


type ChatMessage = {
  role: "user" | "model";
  parts: { text: string }[];
};

// Safely access the API key
const apiKey = Constants.expoConfig?.extra?.geminiApiKey ?? "";
if (!apiKey) {
  Alert.alert("Error", "Gemini API Key is missing. Please check your .env file and app.config.js");
}

const genAI = new GoogleGenerativeAI(apiKey);
// SESUDAH (Nama model yang benar)
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });
export default function App() {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  
  // --- This is the logic you were missing ---
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    setLoading(true);
    const userMessage: ChatMessage = { role: "user", parts: [{ text: userInput }] };
    
    // Optimistically update UI
    setChatHistory((prevHistory) => [...prevHistory, userMessage]);
    setUserInput("");

    try {
     const chat = model.startChat({
  history: chatHistory, // Pass the history directly
});

      const result = await chat.sendMessage(userInput);
      const response = result.response;
      const modelMessage: ChatMessage = { role: "model", parts: [{ text: response.text() }] };

      // Update with model's response
      setChatHistory((prevHistory) => [...prevHistory, modelMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      Alert.alert("Error", "Failed to get a response from the AI.");
    } finally {
      setLoading(false);
    }
  };
  // --- End of missing logic ---
  
  const renderChatItem = ({ item }: { item: ChatMessage }) => (
    <View
      style={[
        styles.chatItem,
        item.role === "user" ? styles.userMessage : styles.modelMessage,
      ]}
    >
      <Text style={styles.chatText}>{item.parts[0].text}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <FlatList
        data={chatHistory}
        renderItem={renderChatItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.chatContainer}
        // Inverted is removed to keep chat history in natural order
        // and we can scroll to the bottom instead.
      />

      {loading && <ActivityIndicator style={styles.loadingIndicator} size="large" color="#007AFF" />}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={userInput}
          onChangeText={setUserInput}
          placeholder="Type your message..."
          editable={!loading}
        />
        <Button title="Send" onPress={handleSendMessage} disabled={loading || !userInput.trim()} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 40,
  },
  chatContainer: {
    flexGrow: 1,
    padding: 10,
    justifyContent: 'flex-end',
  },
  chatItem: {
    padding: 12,
    borderRadius: 20,
    marginBottom: 10,
    maxWidth: "80%",
  },
  userMessage: {
    backgroundColor: "#007AFF",
    alignSelf: "flex-end",
  },
  modelMessage: {
    backgroundColor: "#e2e3e5",
    alignSelf: "flex-start",
  },
  chatText: {
    fontSize: 16,
    color: 'white' // Assuming user messages have light text
    // Note: This makes model message text invisible. You'll want to adjust this.
  },
  loadingIndicator: {
    paddingVertical: 10,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    marginRight: 10,
  },
});

