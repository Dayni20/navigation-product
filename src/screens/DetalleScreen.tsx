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
        <Text style={detalleStyles.category}>{item.category}</Text>
      </View>

      <View style={detalleStyles.card}>
        <View style={detalleStyles.descriptionContainer}>
          <Text style={detalleStyles.descriptionLabel}>📋 Descripción</Text>
          <Text style={detalleStyles.descriptionText}>{item.description}</Text>
        </View>

        <InfoRow label="💰 Precio" value={`$${item.price.toFixed(2)}`} />
        <InfoRow label="🏷️ Categoría" value={item.category} />
        <InfoRow label="🆔 ID" value={item.id} />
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

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow = ({ label, value }: InfoRowProps) => (
  <View style={detalleStyles.row}>
    <Text style={detalleStyles.rowLabel}>{label}</Text>
    <Text style={detalleStyles.rowValue}>{value}</Text>
  </View>
);
