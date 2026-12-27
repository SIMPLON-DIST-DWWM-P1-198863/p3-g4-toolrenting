export type Article = {
  id: number;
  name: string;
  prix_jour: number;
  id_categorie: number;
  photo_url: string | null;
  description: string;
  etat: string;
  caution: number;
};
