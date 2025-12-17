import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Modal } from 'react-native';
import * as VectorIcons from '@expo/vector-icons';
import QuickValuesBar from './QuickValuesBar';



export default function AddCaloriesModal({ visible, onClose, onAdd, initialValue, type }) {
  const [value, setValue] = useState(initialValue || '');

  const isWater = type === 'water';
  const quickValues = isWater ? [100, 250, 500, 750, 1000] : [100, 250, 500, 750, 1000];
  const icon = isWater ? 'water' : 'fire';
  const color = isWater ? '#2196F3' : '#e53935';
  const label = isWater ? 'Adicionar Água' : 'Adicionar Calorias';
  const placeholder = isWater ? 'Ex: 250 mL' : 'Ex: 250';

  // Função para zerar o valor total (calorias ou água)
  const handleResetTotal = async () => {
    if (isWater) {
      // Zera água
      try {
        (await import('@react-native-async-storage/async-storage')).default.setItem('water', '0');
      } catch {}
      if (onAdd) onAdd(-9999999); // força update externo se necessário
    } else {
      // Zera calorias
      try {
        (await import('@react-native-async-storage/async-storage')).default.setItem('calories', '0');
      } catch {}
      if (onAdd) onAdd(-9999999); // força update externo se necessário
    }
    setValue('');
    onClose();
  };

  const handleAdd = () => {
    const num = parseInt(value.replace(/\D/g, ''), 10);
    if (!isNaN(num)) {
      onAdd(num);
      setValue('');
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <VectorIcons.MaterialCommunityIcons name={icon} size={36} color={color} style={{ marginBottom: 8 }} />
          <Text style={styles.title}>{label}</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { marginRight: 0 }]}
              keyboardType="numeric"
              placeholder={placeholder}
              value={value}
              onChangeText={setValue}
              autoFocus
            />
          </View>
          <QuickValuesBar
            values={quickValues}
            onSelect={v => { setValue(String(v)); }}
            icon={icon}
            color={color}
            small
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.btn} onPress={onClose}><Text>Cancelar</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnAdd, {flex:1.5}]} onPress={handleAdd}><Text style={{color:'#fff'}}>Adicionar</Text></TouchableOpacity>
          </View>
          {/* Botão Zerar centralizado abaixo de Adicionar */}
          <TouchableOpacity style={[styles.btnReset, { backgroundColor: isWater ? '#2196F3' : '#e53935' }]} onPress={handleResetTotal}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>{isWater ? 'Zerar Água' : 'Zerar Calorias'}</Text>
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
