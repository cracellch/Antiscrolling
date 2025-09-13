import React, { useState, useRef, useEffect } from "react";
import { View, ScrollView, Text, StyleSheet } from "react-native";

export default function IndexScreen() {
  const [scrollTime, setScrollTime] = useState(0);
  const scrollActive = useRef(false);
  const inactivityTimer = useRef<NodeJS.Timeout | null>(null);
  const intervalTimer = useRef<NodeJS.Timeout | null>(null);

  // Intervalo que suma 1s mientras s scrollActive = true
  useEffect(() => {
    if (!intervalTimer.current) {
      intervalTimer.current = setInterval(() => {
        if (scrollActive.current) {
          setScrollTime((prev) => {
            const newTime = prev + 1;
            console.log("⏱ Tiempo acumulado:", newTime);
            return newTime;
          });
        }
      }, 1000);
    }

    return () => {
      if (intervalTimer.current) clearInterval(intervalTimer.current);
    };
  }, []);

  // Cuando detectamos scroll, activamos scrollActive y reiniciamos el "timeout de inactividad"
  const handleScrollStart = () => {
    console.log("▶️ Scroll detectado");
    scrollActive.current = true;

    // Si había un timeout corriendo, lo limpiamos (porque ya volvió a scrollear)
    if (inactivityTimer.current) {
      clearTimeout(inactivityTimer.current);
      inactivityTimer.current = null;
    }
  };

  const handleScrollEnd = () => {
    console.log("⏸ Scroll detenido");
    scrollActive.current = false;

    // Inicia un temporizador de 10 segundos de inactividad
    inactivityTimer.current = setTimeout(() => {
      console.log("🔄 Reiniciando contador por inactividad > 10s");
      setScrollTime(0);
    }, 10000); // 10 segundos
  };

  return (
    <View style={styles.container}>
      <View style={styles.counterBox}>
        <Text style={styles.counterText}>⏱ Tiempo scrolleando: {scrollTime}s</Text>
      </View>

      <ScrollView
        style={styles.scrollArea}
        onScrollBeginDrag={handleScrollStart}
        onScrollEndDrag={handleScrollEnd}
        scrollEventThrottle={16}
      >
        {[...Array(50)].map((_, i) => (
          <Text key={i} style={styles.item}>
            Elemento {i + 1}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  counterBox: {
    padding: 10,
    backgroundColor: "#222",
    alignItems: "center",
  },
  counterText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  scrollArea: { padding: 20 },
  item: {
    padding: 20,
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 2,
  },
});
