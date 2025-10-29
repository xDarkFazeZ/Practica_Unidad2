import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Pressable,
  Platform,
} from "react-native";
import AlumnoBadge from "./components/AlumnoBadge";

/** 👉 Cambia tu nombre completo aquí */
const FULL_NAME = "JUAN IRAM GAMEZ AGUILAR";

export default function App() {
  // (d) Logs de render
  console.log("[Render] App se está renderizando");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false); // (b) y (c)

  // Log montaje/desmontaje (extra)
  useEffect(() => {
    console.log("[Mount] App montada");
    return () => console.log("[Unmount] App desmontada");
  }, []);

  const onSignIn = () => {
    setAuthed(true);
    // (b) Alerta tipo Figura 2
    Alert.alert("Alert", "User successfully logged  in");
  };

  const subtitle = authed ? "Sesión iniciada ✔" : "Por favor inicia sesión";

  return (
    <View style={styles.screen}>
      {/* (a) Flex azul con tu nombre */}
      <View style={styles.header}>
        <Text style={styles.headerName}>Juan Iram Gámez Aguilar</Text>
        <View style={{ height: 10 }} />
        <Text style={styles.headerSub}>
          <Text style={{ fontWeight: "700" }}>React Native</Text>  –  User registration
        </Text>
        <Text style={styles.headerFullName}>{FULL_NAME}</Text>
      </View>

      {/* Subtítulo (operador ternario) */}
      <Text style={[styles.subtitle, authed && { opacity: 0.85 }]}>{subtitle}</Text>

      {/* Formulario */}
      <View style={styles.form}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu usuario"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          placeholderTextColor="#9aa3af"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#9aa3af"
        />

        {/* Botón “pill” (deshabilita al autenticar) */}
        <Pressable
          onPress={onSignIn}
          disabled={authed}
          style={({ pressed }) => [
            styles.button,
            authed && styles.buttonDisabled,
            pressed && !authed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>
      </View>

      {/* (f) Componente propio con props */}
      <AlumnoBadge nombre={FULL_NAME} verificado={authed} />
    </View>
  );
}

const BLUE = "#2E6EBE";
const INPUT_BG = "#EEF2F7";

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  header: {
    backgroundColor: BLUE,
    borderRadius: 18,
    paddingVertical: 26,
    paddingHorizontal: 22,
    ...Platform.select({
      ios: { shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
      android: { elevation: 4 },
    }),
  },
  headerName: { color: "#E7F0FF", fontSize: 20, fontWeight: "700" },
  headerSub: { color: "#D8E6FF", fontSize: 14, marginTop: 2 },
  headerFullName: { color: "#EAF2FF", fontSize: 12, marginTop: 10, opacity: 0.9 },
  subtitle: { marginTop: 16, fontSize: 15, color: "#374151" },
  form: { marginTop: 18 },
  label: { fontSize: 13, color: "#4B5563", marginBottom: 8, marginTop: 14 },
  input: {
    backgroundColor: INPUT_BG,
    borderRadius: 28,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  button: {
    marginTop: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 28,
    paddingVertical: 14,
    backgroundColor: BLUE,
  },
  buttonPressed: { opacity: 0.9 },
  buttonDisabled: { backgroundColor: "#9DB7E6" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600" },
});
