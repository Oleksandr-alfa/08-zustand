

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CreateNote } from '@/types/note'


export const initialDraft: CreateNote = {
  title: '',
  content: '',
  tag: 'Todo',
};


interface NoteFormStore {
  draft: CreateNote;
  setDraft: (draft: CreateNote) => void;
  clearDraft: () => void;
}

export const useNoteFormStore = create<NoteFormStore>()(persist(
  (set) => ({
    draft: initialDraft,
    setDraft: (draft) => set({ draft }),
    clearDraft: () => set({ draft: initialDraft })
  }), {
    name: 'create-note-form-storage', partialize: (state) => ({ draft: state.draft }),
}
));