// TODO: adjust this interface to match the object your API uses.
export interface Item {
  albumId: number | null;
  id?: number;   // many APIs use numeric IDs
  title: string;
  thumbnailUrl?: string;
  // add more fields as needed, e.g.:
  // price?: number;
  // createdAt?: string;
}
