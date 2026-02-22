import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface NoteDraft {
    title: string;
    content: string;
    tag: string;
}

interface NoteState {
    draft: NoteDraft;
    setDraft: (update: Partial<NoteDraft>) => void; resetDraft: () => void;
}

export const useNoteStore = create<NoteState>()(
    persist((set) => ({
        draft: { title: '', content: '', tag: 'Personal' },
        setDraft: (update) => set((state) => ({ draft: { ...state.draft, ...update } })),
        resetDraft: () => set(
            { draft: { title: '', content: '', tag: 'Personal' } }),
    }),
        { name: 'note-draft-storage' }));