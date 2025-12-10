import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: '¡Hola! ¿En qué puedo ayudarte?', sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef(null);
  
  // Animaciones
  const chatWindowAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(chatWindowAnim, {
      toValue: isOpen ? 1 : 0,
      useNativeDriver: true,
      tension: 40,
      friction: 8,
    }).start();

    Animated.spring(buttonScale, {
      toValue: isOpen ? 0 : 1,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputText,
        sender: 'user'
      };
      setMessages([...messages, newMessage]);
      setInputText('');

      // Simular respuesta del bot
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          text: 'Gracias por tu mensaje. Pronto te responderé.',
          sender: 'bot'
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const chatWindowTranslateY = chatWindowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [height, 0],
  });

  const chatWindowOpacity = chatWindowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <>
      {/* Botón flotante */}
      <Animated.View
        style={[
          styles.floatButtonContainer,
          {
            transform: [{ scale: buttonScale }],
            opacity: buttonScale,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.chatFloatBtn}
          onPress={() => setIsOpen(true)}
        >
          <Text style={styles.chatIcon}>💬</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Ventana del chat */}
      {isOpen && (
        <Animated.View
          style={[
            styles.chatWindow,
            {
              transform: [{ translateY: chatWindowTranslateY }],
              opacity: chatWindowOpacity,
            },
          ]}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.chatContainer}
          >
            {/* Header del chat */}
            <View style={styles.chatHeader}>
              <View style={styles.chatHeaderInfo}>
                <View style={styles.botAvatar}>
                  <Text style={styles.botAvatarText}>🤖</Text>
                </View>
                <View>
                  <Text style={styles.chatHeaderTitle}>Asistente Virtual</Text>
                  <Text style={styles.status}>En línea</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.closeChatBtn}
                onPress={() => setIsOpen(false)}
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Mensajes */}
            <ScrollView
              ref={scrollViewRef}
              style={styles.chatMessages}
              contentContainerStyle={styles.chatMessagesContent}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.message,
                    message.sender === 'user' && styles.userMessage,
                  ]}
                >
                  {message.sender === 'bot' && (
                    <View style={styles.messageAvatar}>
                      <Text style={styles.avatarText}>🤖</Text>
                    </View>
                  )}
                  <View
                    style={[
                      styles.messageBubble,
                      message.sender === 'bot'
                        ? styles.botMessageBubble
                        : styles.userMessageBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        message.sender === 'user' && styles.userMessageText,
                      ]}
                    >
                      {message.text}
                    </Text>
                  </View>
                  {message.sender === 'user' && (
                    <View style={[styles.messageAvatar, styles.userAvatar]}>
                      <Text style={styles.avatarText}>👤</Text>
                    </View>
                  )}
                </View>
              ))}
            </ScrollView>

            {/* Input de escritura */}
            <View style={styles.chatInputContainer}>
              <TextInput
                value={inputText}
                onChangeText={setInputText}
                placeholder="Escribe tu mensaje..."
                placeholderTextColor="#999"
                multiline
                style={styles.chatInput}
                maxLength={500}
              />
              <TouchableOpacity
                onPress={handleSendMessage}
                style={[
                  styles.sendBtn,
                  !inputText.trim() && styles.sendBtnDisabled,
                ]}
                disabled={!inputText.trim()}
              >
                <Text style={styles.sendIcon}>➤</Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </Animated.View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  floatButtonContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 999,
    elevation: 10, // Para Android
  },
  chatFloatBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0098ff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#0098ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  chatIcon: {
    fontSize: 28,
  },
  chatWindow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    backgroundColor: 'white',
    zIndex: 1000,
  },
  chatContainer: {
    flex: 1,
  },
  chatHeader: {
    backgroundColor: '#0098ff',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
  },
  chatHeaderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botAvatar: {
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botAvatarText: {
    fontSize: 20,
  },
  chatHeaderTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  status: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
  },
  closeChatBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: 'white',
    fontSize: 24,
  },
  chatMessages: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  chatMessagesContent: {
    padding: 20,
    gap: 12,
  },
  message: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 12,
  },
  userMessage: {
    flexDirection: 'row-reverse',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    backgroundColor: '#0098ff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatar: {
    backgroundColor: '#34495e',
  },
  avatarText: {
    fontSize: 16,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 16,
  },
  botMessageBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
  },
  userMessageBubble: {
    backgroundColor: '#0098ff',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  userMessageText: {
    color: 'white',
  },
  chatInputContainer: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    padding: 10,
    paddingHorizontal: 16,
    fontSize: 14,
    maxHeight: 80,
    color: '#000',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0098ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: '#ccc',
  },
  sendIcon: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default ChatBot;