// ~/instagram-next/components/CreateFeedModalRoot.jsx
'use client';

import { useUiStore } from '@/stores/useUiStore.ts';
import CreateFeedModal from './CreateFeedModal.tsx';

export default function CreateFeedModalRoot() {
  const isOpen = useUiStore((state) => state.isCreateFeedOpen);
  const close = useUiStore((state) => state.closeCreateFeed);

  if (!isOpen) {
    return null;
  }

  return <CreateFeedModal onClose={close} />;
}
