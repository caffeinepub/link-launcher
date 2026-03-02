import { useState } from 'react';
import { useGetLinks } from '@/hooks/useQueries';
import LinkBox from './LinkBox';
import EditLinkModal from './EditLinkModal';
import { Skeleton } from '@/components/ui/skeleton';

const TOTAL_BOXES = 6;

export default function LinkGrid() {
  const { data: links, isLoading, isError } = useGetLinks();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
  };

  const handleClose = () => {
    setEditingIndex(null);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 mt-2">
        {Array.from({ length: TOTAL_BOXES }).map((_, i) => (
          <Skeleton key={i} className="h-[120px] rounded-2xl bg-app-card/60" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center mt-16 gap-3 text-center px-4">
        <span className="text-4xl">⚠️</span>
        <p className="text-app-subtitle font-medium">Failed to load links. Please try again.</p>
      </div>
    );
  }

  const displayLinks = Array.from({ length: TOTAL_BOXES }, (_, i) => links?.[i] ?? { displayLabel: '', url: '' });

  return (
    <>
      <div className="grid grid-cols-2 gap-4 mt-2">
        {displayLinks.map((link, index) => (
          <LinkBox
            key={index}
            index={index}
            link={link}
            onEdit={() => handleEdit(index)}
          />
        ))}
      </div>

      {editingIndex !== null && (
        <EditLinkModal
          index={editingIndex}
          link={displayLinks[editingIndex]}
          onClose={handleClose}
        />
      )}
    </>
  );
}
