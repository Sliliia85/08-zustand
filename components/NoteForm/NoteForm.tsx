'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { createNote } from '../../lib/api';
import { useNoteStore } from '@/stores/useNoteStore';
import css from './NoteForm.module.css';

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, resetDraft } = useNoteStore();

  const createNoteMutation = useMutation({
    mutationFn: createNote, onSuccess: () => {
      toast.success('Note created successfully!');
      queryClient.invalidateQueries({ queryKey: ['notes'] }); resetDraft();
      router.push('/notes/filter/all');
    }, onError: (error: Error) => { toast.error(`Error: ${ error.message }`); },
  });

const handleChange = (e: any) => { setDraft({ [e.target.name]: e.target.value }); };

  const handleSubmit = (e: React.BaseSyntheticEvent) => {
    e.preventDefault();
    const noteData: any = { ...draft, updatedAt: new Date().toISOString(), };
    createNoteMutation.mutate(noteData);
  };
    

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}> Title <input className={css.input} name="title" type="text" value={draft.title || ''} onChange={handleChange} required /> </label>
      <label className={css.label}> Content <textarea className={css.textarea} name="content" value={draft.content || ''} onChange={handleChange} required /> </label>
      <label className={css.label}> Tag <select className={css.select} name="tag" value={draft.tag || 'Personal'} onChange={handleChange} required >
        <option value="Personal">Personal</option>
        <option value="Work">Work</option> <option value="Todo">Todo</option>
        <option value="Meeting">Meeting</option> <option value="Shopping">Shopping</option>
      </select>
      </label>
      <button type="submit" className={css.button}>Create Note</button>
    </form>
  );
}