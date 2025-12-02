import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, Alert, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Cadastro'>;

export default function Cadastro({ navigation }: Props) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [foto, setFoto] = useState<string | undefined>(undefined);
  const [loadingPhoto, setLoadingPhoto] = useState(false);

 const tirarFoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Permissão negada para acessar a câmera!');
        return;
      }

      setLoadingPhoto(true);
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

      if (!result.canceled) {
        setFoto(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Erro ao abrir câmera:', error);
      Alert.alert('Erro', 'Não foi possível abrir a câmera.');
    } finally {
      setLoadingPhoto(false);
    }
  };
  
     const verPerfil = () => {
    if (!nome.trim() || !email.trim()) {
      Alert.alert('Dados incompletos', 'Preencha nome e e-mail antes de ver o perfil.');
      return;
    }

    navigation.navigate('Perfil', { nome: nome.trim(), email: email.trim(), foto });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Cadastro</Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          placeholder="Seu nome"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
          autoCapitalize="words"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          placeholder="seu@email.com"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          autoCapitalize="none"
        />

         <View style={{ height: 12 }} />

        <TouchableOpacity style={styles.button} onPress={tirarFoto} disabled={loadingPhoto}>
          <Text style={styles.buttonText}>{loadingPhoto ? 'Abrindo câmera...' : 'Tirar Foto'}</Text>
        </TouchableOpacity>

        <View style={{ height: 12 }} />

        {foto ? (
          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>Foto capturada:</Text>
            <Image source={{ uri: foto }} style={styles.previewImage} />
          </View>
        ) : (
          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>Nenhuma foto capturada</Text>
          </View>
        )}

        <View style={{ height: 18 }} />

        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={verPerfil}>
          <Text style={[styles.buttonText, { color: '#fff' }]}>Ver Perfil</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
        <Text style={styles.note}>Observação: permita o uso da câmera quando solicitado.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

   const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'stretch',
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  label: { fontSize: 14, marginBottom: 6 },
  input: { borderWidth: 2, borderColor: '#14ccf5ff', borderRadius: 12, padding: 10, marginBottom: 8, backgroundColor: '#fff' },
  button: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#e51010ff',
    alignItems: 'center',
    backgroundColor: '#c9f0edff',
  },
  primaryButton: { backgroundColor: 'hsla(0, 66%, 50%, 1.00)', borderColor: '#db1313ff' },
  buttonText: { fontSize: 17, color: '#d52323ff' },
  previewContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  previewLabel: { marginBottom: 8, color: '#555' },
  previewImage: { width: 240, height: 320, borderRadius: 18 },
  note: { fontSize: 12, color: '#666', textAlign: 'center' },
});