import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Template } from '../types';
import { defaultTemplates } from '../data/defaultTemplates';

interface TemplateStore {
  templates: Template[];
  addTemplate: (template: Template) => void;
  updateTemplate: (id: string, tempInfo: Partial<Template>) => void;
  deleteTemplate: (id: string) => void;
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set) => ({
      templates: defaultTemplates,
      addTemplate: (template) => set((state) => ({ templates: [template, ...state.templates] })),
      updateTemplate: (id, tempInfo) =>
        set((state) => ({
          templates: state.templates.map((t) =>
            t.id === id && !t.isDefault ? { ...t, ...tempInfo } : t
          ),
        })),
      deleteTemplate: (id) =>
        set((state) => ({
          templates: state.templates.filter((t) => t.id !== id || t.isDefault), // Cant delete defaults
        })),
    }),
    {
      name: 'carrycue-templates-storage',
    }
  )
);
