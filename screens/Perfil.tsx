import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

export default function Perfil({ route, navigation }: Props) {
  
  const params = route.params;
  const nome = params?.nome ?? '';
  const email = params?.email ?? '';
  const foto = params?.foto;

   if (!params) {
    
    Alert.alert('Erro', 'Nenhum dado de perfil fornecido.');
    navigation.goBack();
    return null;
  }

   return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}> Meu Perfil</Text>

      {foto ? (
        <Image source={{ uri: foto }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
        <Text style={styles.avatarPlaceholderText}>Sem foto</Text>
        </View>
      )}

      <View style={styles.infoBox}>
        <Text style={styles.label}>Nome</Text>
        <Text style={styles.info}>{nome}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>E-mail</Text>
        <Text style={styles.info}>{email}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

    const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  avatar: { width: 220, height: 300, borderRadius: 8, marginBottom: 14 },
  avatarPlaceholder: { backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  avatarPlaceholderText: { color: '#777' },
  infoBox: { width: '100%', backgroundColor: '#fff', padding: 16, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  label: { color: '#666', fontSize: 13 },
  info: { fontSize: 16, fontWeight: '600', marginTop: 4 },
  button: { marginTop: 18, padding: 12, borderRadius: 8, backgroundColor: '#c62828', alignItems: 'center', width: '100%' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

