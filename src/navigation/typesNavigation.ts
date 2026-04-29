import { Product } from '../types';

export type CatalogoStackParamList = {
  Lista: undefined;
  Detalle: { item: Product };
};

export type RootTabParamList = {
  Catalogo: undefined;
  AcercaDe: undefined;
};
