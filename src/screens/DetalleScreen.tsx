import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { detalleStyles } from '../styles/appStyles';
import { CatalogoStackParamList } from '../navigation/typesNavigation';

type DetalleRouteProp = RouteProp<CatalogoStackParamList, 'Detalle'>;

export const DetalleScreen = () => {
  const route = useRoute<DetalleRouteProp>();
  const navigation = useNavigation();
  const { item } = route.params;

  return (
    <ScrollView style={detalleStyles.container}>
      <View style={detalleStyles.hero}>
        <Text style={detalleStyles.emoji}>{item.emoji}</Text>
        <Text style={detalleStyles.name}>{item.name}</Text>
      </View>

      <View style={detalleStyles.card}>
        <View style={detalleStyles.descriptionContainer}>
          <Text style={detalleStyles.descriptionLabel}>📋 Descripción</Text>
          <Text style={detalleStyles.descriptionText}>{item.description}</Text>
        </View>
      </View>

      <View style={detalleStyles.actions}>
        <TouchableOpacity
          style={[detalleStyles.btn, detalleStyles.btnSecondary]}
          onPress={() => navigation.goBack()}
        >
          <Text style={detalleStyles.btnSecondaryText}>← Volver al catálogo</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
