
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import * as VectorIcons from '@expo/vector-icons';

// Verde principal do app
const GREEN = '#00C853';


export default function QuickValuesBar({ values, onSelect, icon, color, small }) {
  return (
    <View style={[styles.wrapper, small && styles.wrapperSmall]}>
      <View style={[styles.row, small && styles.rowSmall]}>
        {values.map((v, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.btn,
              small && styles.btnSmall,
              { backgroundColor: color || GREEN },
              { marginHorizontal: 2, marginVertical: 2 },
            ]}
            onPress={() => onSelect(v)}
            activeOpacity={0.85}
          >
            {icon ? (
              <VectorIcons.MaterialCommunityIcons name={icon} size={small ? 14 : 18} color="#fff" style={{ marginRight: 4 }} />
            ) : null}
            <Text style={[styles.btnText, small && styles.btnTextSmall]}>
              {typeof v === 'object' && v.h !== undefined
                ? `${v.h}h${v.m && v.m > 0 ? ' ' + v.m + 'm' : ''}`
                : `+${v}`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'transparent',
    borderRadius: 14,
    padding: 0,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    minWidth: 0,
    maxWidth: '100%',
  },
  wrapperSmall: {
    padding: 0,
    minWidth: 0,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 0,
  },
  rowSmall: {
    gap: 0,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    elevation: 2,
    minWidth: 36,
    justifyContent: 'center',
  },
  btnSmall: {
    paddingVertical: 3,
    paddingHorizontal: 7,
    minWidth: 24,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  btnTextSmall: {
    fontSize: 13,
  },
});
