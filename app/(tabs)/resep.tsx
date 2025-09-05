// App.js
import Constants from "expo-constants";
import { useEffect, useState } from "react";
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
import { getAuth } from "firebase/auth";

 const getChatHistory = async () => {
   const auth = getAuth();
   const user = auth.currentUser;
   console.log("Current User:", auth);
   try {
     const res = await fetch(`http://10.0.2.2:3000/api/init?uid=${user?.uid}`);
     const data = await res.json();
     return data;
   } catch (error) {
     console.error("Error fetching chat history:", error);
     return [];
   }
 };

 
const callGenerateAPI = async (prompt : string) => {
  const auth = getAuth();
  const user = auth.currentUser;
  console.log("Current User:", auth);
    try {
      const res = await fetch("http://10.0.2.2:3000/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, uid: user?.uid }),
      });

      const data = await res.json();
      return(data.result);
    } catch (error) {
      console.error("API error:", error);
      return("Error calling API");
    }
  };


type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

// Safely access the API key

const apiKey = Constants.expoConfig?.extra?.OPENROUTER_API_KEY ?? "";
console.log("API Key:", apiKey);

if (!apiKey) {

  Alert.alert("Error", "OpenRouter API Key is missing. Please check your .env file and app.config.js");
}

//const genAI = new GoogleGenerativeAI(apiKey);
// SESUDAH (Nama model yang benar)
//const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });
export default function App() {

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  
  
  // --- This is the logic you were missing ---
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      const history = await getChatHistory();
      setChatHistory(history);
    };
    fetchData();
  }, []);
  const handleSendMessage = async () => {
    if (!userInput.trim()) return;
    

    setLoading(true);
    const text = await callGenerateAPI(userInput);
  
    // Optimistically update UI
    setChatHistory(text);
    setUserInput("");


      setLoading(false);
    
  };
  // --- End of missing logic ---
  
  const renderChatItem = ({ item }: { item: ChatMessage }) => (
    <View
      style={[
        styles.chatItem,
        item.role === "user" ? styles.userMessage : styles.modelMessage,
      ]}
    >
      <Text style={styles.chatText}>{item.content}</Text>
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
    color: 'black' // Assuming user messages have light text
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

