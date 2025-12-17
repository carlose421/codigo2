import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import * as VectorIcons from '@expo/vector-icons';
import QuickValuesBar from './QuickValuesBar';


export default function AddSleepModal({ visible, onClose, onAdd }) {
  const [hours, setHours] = useState('');
  const [minutes, setMinutes] = useState('');

  // Função para zerar o valor total de sono
  const handleResetTotal = async () => {
    try {
      (await import('@react-native-async-storage/async-storage')).default.setItem('sleep', '0');
    } catch {}
    if (onAdd) onAdd({ hours: 0, minutes: 0, reset: true });
    setHours('');
    setMinutes('');
    onClose();
  };

  const handleAdd = () => {
    const h = parseInt(hours.replace(/\D/g, ''), 10) || 0;
    const m = parseInt(minutes.replace(/\D/g, ''), 10) || 0;
    onAdd({ hours: h, minutes: m });
    setHours('');
    setMinutes('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <VectorIcons.MaterialCommunityIcons name="bed-clock" size={36} color="#2f95dc" style={{ marginBottom: 8 }} />
          <Text style={styles.title}>Adicionar Sono</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { marginRight: 8 }]}
              keyboardType="numeric"
              placeholder="Horas"
              value={hours}
              onChangeText={setHours}
              maxLength={2}
              autoFocus
            />
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="Minutos"
              value={minutes}
              onChangeText={setMinutes}
              maxLength={2}
            />
          </View>
          <QuickValuesBar
            values={[
              { h: 6, m: 0 },
              { h: 7, m: 30 },
              { h: 8, m: 0 },
              { h: 9, m: 0 },
            ]}
            onSelect={v => { setHours(String(v.h)); setMinutes(String(v.m)); }}
            icon="sleep"
            color="#2f95dc"
            small // nova prop para botões menores (será tratada no QuickValuesBar)
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.btn} onPress={onClose}><Text>Cancelar</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnAdd, {flex:1.5}]} onPress={handleAdd}><Text style={{color:'#fff'}}>Adicionar</Text></TouchableOpacity>
          </View>
          <TouchableOpacity style={[styles.btnReset, { backgroundColor: '#2f95dc' }]} onPress={handleResetTotal}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Zerar Sono</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#fff', borderRadius: 12, padding: 24, width: 300, alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, width: 80, marginBottom: 16, fontSize: 16, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', width: '100%', marginBottom: 8 },
  btn: { flex: 1, alignItems: 'center', padding: 12 },
  btnAdd: { backgroundColor: '#e53935', borderRadius: 8, marginLeft: 8 },
  btnReset: { backgroundColor: '#2196F3', borderRadius: 8, marginTop: 10, paddingVertical: 12, paddingHorizontal: 24, alignSelf: 'center', minWidth: 160, alignItems: 'center' },
});