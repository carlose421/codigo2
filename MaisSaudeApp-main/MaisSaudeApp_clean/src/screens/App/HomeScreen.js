import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import AddCaloriesModal from '../../components/AddCaloriesModal';
import AddSleepModal from '../../components/AddSleepModal';
import { COLORS, SIZES } from '../../constants/theme';
import IMAGES from '../../constants/images';
import { auth } from '@/firebase/config';
import * as VectorIcons from '@expo/vector-icons';

const InfoCard = ({ icon, title, value, meta, color, onPress }) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  return (
    <Wrapper style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <VectorIcons.MaterialCommunityIcons name={icon} size={30} color={COLORS.textPrimary} />
        <View>
          <Text style={styles.cardValue}>{value}</Text>
          <Text style={styles.cardMeta}>{meta}</Text>
        </View>
      </View>
      <View style={{alignItems: 'flex-end'}}>
        <VectorIcons.MaterialCommunityIcons name={icon === "water" ? "water" : "chart-donut"} size={40} color={color || COLORS.textPrimary} />
      </View>
    </Wrapper>
  );
};

const ActivityButton = ({ label, icon, onPress }) => (
    <TouchableOpacity style={styles.activityBtn} onPress={onPress}>
        <View style={styles.iconCircle}>
        <VectorIcons.MaterialCommunityIcons name={icon} size={24} color={COLORS.textPrimary} />
      </View>
        <Text style={styles.activityText}>{label}</Text>
    </TouchableOpacity>
)

import { getUserProfile } from '@/services/firestore';

export default function HomeScreen({ navigation }) {
  const [profile, setProfile] = useState(null);
  const [calories, setCalories] = useState(1200);
  const [modalCaloriesVisible, setModalCaloriesVisible] = useState(false);
  const [sleep, setSleep] = useState(0); // horas
  const [modalSleepVisible, setModalSleepVisible] = useState(false);
  const [water, setWater] = useState(1250); // mL
  const [modalWaterVisible, setModalWaterVisible] = useState(false);
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const uid = auth.currentUser?.uid;
        if (!uid) return;
        const u = await getUserProfile(uid);
        if (mounted) setProfile(u);
      } catch (e) {
        // ignore
      }
    })();
    // Carregar calorias, sono e água do AsyncStorage
    (async () => {
      try {
        const storage = (await import('@react-native-async-storage/async-storage')).default;
        const rawCal = await storage.getItem('calories');
        if (rawCal) setCalories(Number(rawCal));
        const rawSleep = await storage.getItem('sleep');
        if (rawSleep) setSleep(Number(rawSleep));
        const rawWater = await storage.getItem('water');
        if (rawWater) setWater(Number(rawWater));
      } catch {}
    })();
    return () => (mounted = false);
  }, []);

  const handleAddCalories = async (add) => {
    if (add === -9999999) {
      setCalories(0);
      try {
        (await import('@react-native-async-storage/async-storage')).default.setItem('calories', '0');
      } catch {}
      return;
    }
    const newVal = calories + add;
    setCalories(newVal);
    try {
      (await import('@react-native-async-storage/async-storage')).default.setItem('calories', String(newVal));
    } catch {}
  };

  const handleAddSleep = async ({ hours, minutes, reset }) => {
    if (reset) {
      setSleep(0);
      try {
        (await import('@react-native-async-storage/async-storage')).default.setItem('sleep', '0');
      } catch {}
      return;
    }
    // Define o valor de sono em horas + minutos
    const total = Math.max(0, (Number(hours) || 0) + (Number(minutes) || 0) / 60);
    setSleep(total);
    try {
      (await import('@react-native-async-storage/async-storage')).default.setItem('sleep', String(total));
    } catch {}
  };

  const handleAddWater = async (add) => {
    if (add === -9999999) {
      setWater(0);
      try {
        (await import('@react-native-async-storage/async-storage')).default.setItem('water', '0');
      } catch {}
      return;
    }
    const newVal = Math.max(0, water + add);
    setWater(newVal);
    try {
      (await import('@react-native-async-storage/async-storage')).default.setItem('water', String(newVal));
    } catch {}
  };


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{profile?.name ? profile.name : '+Saúde'}</Text>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <VectorIcons.Ionicons name="log-out-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{paddingBottom: 100, paddingHorizontal: SIZES.padding}}>
        <View style={styles.profileSummary}>
          {profile?.avatar ? (
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { justifyContent: 'center', alignItems: 'center' }]}> 
              <VectorIcons.MaterialCommunityIcons name="account" size={28} color={COLORS.textSecondary} />
            </View>
          )}
          <View style={{marginLeft: 15, flex: 1}}>
            <Text style={{fontWeight: 'bold', fontSize: 16}}>{profile?.name || auth.currentUser?.email?.split('@')[0] || 'Usuário'}</Text>
            {profile?.age ? <Text style={{color: COLORS.textSecondary}}>{profile.age + ' anos'}</Text> : null}
            {profile?.birthDate ? <Text style={{color: COLORS.danger, fontWeight: 'bold', fontSize: 12}}>Data Nascimento: {profile.birthDate}</Text> : null}
          </View>
          <VectorIcons.MaterialCommunityIcons name="heart-pulse" size={50} color="#4DB6AC"/>
        </View>

        <View style={styles.activitiesRow}>
          <ActivityButton label="Caminhada" icon="walk" onPress={() => navigation.navigate('ActivityTracker', { type: 'Caminhada' })} />
          <ActivityButton label="Corrida" icon="run" onPress={() => navigation.navigate('ActivityTracker', { type: 'Corrida' })} />
          <ActivityButton label="Ciclismo" icon="bike" onPress={() => navigation.navigate('ActivityTracker', { type: 'Ciclismo' })} />
          <ActivityButton label="Mais" icon="menu" onPress={() => {}} />
        </View>

        <View style={styles.statsContainer}>
          <InfoCard icon="food-apple" value={calories + ' kcal'} meta="Meta 3.220" onPress={() => setModalCaloriesVisible(true)} />
          <InfoCard icon="bed-clock" value={sleep > 0 ? `${Math.floor(sleep)}h ${Math.round((sleep % 1) * 60)}m` : '0h 0m'} meta="Meta 8 horas" onPress={() => setModalSleepVisible(true)} />
          <InfoCard icon="water" value={water + ' mL'} meta="Meta 2000mL" color="#2196F3" onPress={() => setModalWaterVisible(true)} />
        </View>
        <AddCaloriesModal visible={modalCaloriesVisible} onClose={() => setModalCaloriesVisible(false)} onAdd={handleAddCalories} initialValue={''} />
        <AddSleepModal visible={modalSleepVisible} onClose={() => setModalSleepVisible(false)} onAdd={handleAddSleep} />
        <AddCaloriesModal
          visible={modalWaterVisible}
          onClose={() => setModalWaterVisible(false)}
          onAdd={handleAddWater}
          initialValue={''}
          type="water"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 50 },
  header: { paddingHorizontal: SIZES.padding, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.primary },
  profileSummary: { backgroundColor: COLORS.white, padding: 15, borderRadius: SIZES.radius, flexDirection: 'row', alignItems: 'center', elevation: 2, marginBottom: 25 },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#eee' },
  activitiesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  activityBtn: { alignItems: 'center', flex: 1 },
  iconCircle: { width: 50, height: 50, backgroundColor: COLORS.white, borderRadius: 25, justifyContent: 'center', alignItems: 'center', elevation: 2, marginBottom: 5 },
  activityText: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  statsContainer: { gap: 15 },
  card: { backgroundColor: COLORS.white, padding: 20, borderRadius: SIZES.radius, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
  cardValue: { fontSize: 20, fontWeight: 'bold', marginLeft: 10 },
  cardMeta: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 10 },
});