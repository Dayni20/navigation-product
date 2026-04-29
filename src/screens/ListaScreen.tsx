import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { products } from '../data/products';
import { listaStyles } from '../styles/appStyles';
import { ProductCard } from '../components/ProductCard';
import { CatalogoStackParamList } from '../navigation/typesNavigation';

type Props = StackScreenProps<CatalogoStackParamList, 'Lista'>;

export const ListaScreen = ({ navigation }: Props) => {
  return (
    <View style={listaStyles.container}>
      <View style={listaStyles.header}>
        <Text style={listaStyles.title}>Catálogo</Text>
        <Text style={listaStyles.subtitle}>
          {products.length} productos disponibles
        </Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('Detalle', { item })}
          />
        )}
      />
    </View>
  );
};
