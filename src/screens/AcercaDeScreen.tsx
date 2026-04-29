import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { acercaDeStyles } from '../styles/appStyles';

export const AcercaDeScreen = () => {
  return (
    <ScrollView style={acercaDeStyles.container}>
      <View style={acercaDeStyles.hero}>
        <Text style={acercaDeStyles.appEmoji}>🛒</Text>
        <Text style={acercaDeStyles.appName}>Catálogo Tech v1.0</Text>
        <Text style={acercaDeStyles.appSub}>
          App de demostración React Native
        </Text>
      </View>

      <View style={acercaDeStyles.card}>
        <Text style={acercaDeStyles.sectionTitle}>Integrantes</Text>
        <InfoRow label="Integrante 1" value="Ana García" />
        <InfoRow label="Integrante 2" value="Luis Torres" />
      </View>

      <View style={acercaDeStyles.card}>
        <Text style={acercaDeStyles.sectionTitle}>Información académica</Text>
        <InfoRow label="Carrera" value="Ing. Sistemas" />
        <InfoRow label="Materia" value="Apps Móviles" />
        <InfoRow label="Semestre" value="7mo" />
      </View>

      <View style={acercaDeStyles.card}>
        <Text style={acercaDeStyles.sectionTitle}>Sobre la app</Text>
        <InfoRow label="Versión" value="1.0.0" />
        <InfoRow label="Framework" value="React Native" />
        <InfoRow label="Navegación" value="Stack + Bottom Tabs" />
      </View>
    </ScrollView>
  );
};

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow = ({ label, value }: InfoRowProps) => (
  <View style={acercaDeStyles.row}>
    <Text style={acercaDeStyles.rowLabel}>{label}</Text>
    <Text style={acercaDeStyles.rowValue}>{value}</Text>
  </View>
);
