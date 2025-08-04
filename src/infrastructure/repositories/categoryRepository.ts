import { Category } from '../../domain/entities/Category';

let categories: Category[] = [];

export const categoryRepository = {
  getAll: async (): Promise<Category[]> => categories,
  getById: async (id: string): Promise<Category | undefined> => categories.find(c => c.id === id),
  create: async (category: Category): Promise<void> => { categories.push(category); },
  update: async (id: string, updated: Partial<Category>): Promise<void> => {
    categories = categories.map(c => (c.id === id ? { ...c, ...updated } : c));
  },
  delete: async (id: string): Promise<void> => {
    categories = categories.filter(c => c.id !== id);
  },
};
