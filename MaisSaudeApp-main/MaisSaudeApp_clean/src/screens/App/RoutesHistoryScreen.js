
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as VectorIcons from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, SIZES } from '../../constants/theme';

export default function RoutesHistoryScreen({ navigation }) {
  const [routes, setRoutes] = useState([]);
  useEffect(() => { loadRoutes(); }, []);

  const loadRoutes = async () => {
    try {
      const raw = await AsyncStorage.getItem('routes');
      const arr = raw ? JSON.parse(raw) : [];
      // sort by most recent
      arr.sort((a,b) => b.startTime - a.startTime);
      setRoutes(arr);
    } catch (e) {
      console.warn('Erro carregando rotas', e);
    }
  };


  // Mapeamento de nomes e ícones amigáveis
  const CATEGORY_MAP = {
    Caminhada: { label: 'Caminhada', icon: 'walk', color: '#29B6F6' },
    Corrida: { label: 'Corrida', icon: 'run', color: '#FF7043' },
    Ciclismo: { label: 'Ciclismo', icon: 'bike', color: '#FFD600' },
    Força: { label: 'Força', icon: 'dumbbell', color: '#66BB6A' },
    Outros: { label: 'Outros', icon: 'help-circle', color: '#888' },
    Treino: { label: 'Força', icon: 'dumbbell', color: '#66BB6A' },
  };

  // Agrupa por categoria (type)
  const grouped = routes.reduce((acc, item) => {
    const cat = item.type || 'Outros';
    const key = CATEGORY_MAP[cat] ? cat : 'Outros';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const handleDelete = async (id) => {
    Alert.alert('Excluir atividade', 'Tem certeza que deseja excluir esta atividade?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => {
        try {
          const newArr = routes.filter(r => r.id !== id);
          setRoutes(newArr);
          await AsyncStorage.setItem('routes', JSON.stringify(newArr));
        } catch (e) {
          Alert.alert('Erro', 'Não foi possível excluir.');
        }
      }}
    ]);
  };

  const formatDuration = (sec) => {
    const h = Math.floor(sec/3600);
    const m = Math.floor((sec%3600)/60);
    const s = sec%60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  const renderItem = ({ item }) => {
    const date = new Date(item.startTime).toLocaleString();
    const km = (item.distanceMeters/1000).toFixed(2);
    return (
      <View style={styles.cardRow}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RouteDetail', { routeData: item })}>
          <View style={{flex:1}}>
            <Text style={styles.title}>{date}</Text>
            <Text style={styles.meta}>Distância: {km} km • Duração: {formatDuration(item.duration)} • Vel. média: {item.avgSpeedKmh} km/h</Text>
          </View>
          <Text style={styles.chev}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
          <Text style={{color:'#fff', fontWeight:'bold'}}>Excluir</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Histórico de Atividades</Text>
      {Object.keys(grouped).length === 0 && (
        <Text style={{textAlign:'center', marginTop:20}}>Nenhuma atividade registrada.</Text>
      )}
      {Object.entries(grouped).map(([cat, arr]) => {
        const info = CATEGORY_MAP[cat] || CATEGORY_MAP['Outros'];
        return (
          <View key={cat} style={{marginBottom:18}}>
            <View style={{flexDirection:'row',alignItems:'center',marginBottom:6}}>
              <VectorIcons.MaterialCommunityIcons name={info.icon} size={22} color={info.color} style={{marginRight:6}} />
              <Text style={[styles.catTitle, {color: info.color}]}>{info.label}</Text>
            </View>
            <FlatList
              data={arr}
              keyExtractor={i=>i.id}
              renderItem={renderItem}
              scrollEnabled={false}
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding: SIZES.padding, backgroundColor: COLORS.background },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  catTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6, marginLeft: 2, color: COLORS.primary },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  card: { backgroundColor: 'white', padding: 12, borderRadius: 10, flex: 1, flexDirection: 'row', alignItems: 'center', marginRight: 8 },
  title: { fontWeight: '600' },
  meta: { color: COLORS.textSecondary, marginTop: 6 },
  chev: { fontSize: 24, color: '#ccc', marginLeft: 8 },
  deleteBtn: { backgroundColor: COLORS.danger, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8 },
});
