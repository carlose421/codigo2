import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ActivitySummaryScreen({ route, navigation }) {
  // Recebe os dados da atividade via params
  const {
    activityType = 'Atividade',
    duration = '00:00:00',
    distance = 0,
    speed = '--',
    elevation = 0,
    pace = '--',
    calories = 0,
    steps = 0,
  } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumo da {activityType}</Text>
      <View style={styles.timeContainer}>
        <Text style={styles.label}>Tempo</Text>
        <Text style={styles.time}>{duration}</Text>
      </View>
      <View style={styles.grid}>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Distância</Text>
          <Text style={styles.gridValue}>{distance.toFixed(2)} km</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Velocidade</Text>
          <Text style={styles.gridValue}>{speed} km/h</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Elevação</Text>
          <Text style={styles.gridValue}>{elevation} m</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Ritmo</Text>
          <Text style={styles.gridValue}>{pace} km/h</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Calorias</Text>
          <Text style={styles.gridValue}>{calories} kcal</Text>
        </View>
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Passos</Text>
          <Text style={styles.gridValue}>{steps}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  timeContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#888',
  },
  time: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 32,
  },
  gridItem: {
    width: '45%',
    backgroundColor: '#f5f5f5',
    margin: 8,
    borderRadius: 10,
    alignItems: 'center',
    padding: 16,
  },
  gridLabel: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  gridValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  button: {
    backgroundColor: '#e53935',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
