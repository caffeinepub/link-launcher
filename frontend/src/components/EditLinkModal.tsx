import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Loader2, Link2, Tag, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUpdateLink } from '@/hooks/useQueries';
import type { Link } from '../backend';

interface EditLinkModalProps {
  index: number;
  link: Link;
  onClose: () => void;
}

export default function EditLinkModal({ index, link, onClose }: EditLinkModalProps) {
  const [url, setUrl] = useState(link.url);
  const [displayLabel, setDisplayLabel] = useState(link.displayLabel);
  const [urlError, setUrlError] = useState('');

  const updateLink = useUpdateLink();

  useEffect(() => {
    setUrl(link.url);
    setDisplayLabel(link.displayLabel);
    setUrlError('');
  }, [link]);

  const validateUrl = (value: string): boolean => {
    if (!value.trim()) {
      setUrlError('URL is required');
      return false;
    }
    setUrlError('');
    return true;
  };

  const handleSave = async () => {
    if (!validateUrl(url)) return;

    try {
      await updateLink.mutateAsync({
        index,
        displayLabel: displayLabel.trim(),
        url: url.trim(),
      });
      toast.success('Link saved!');
      onClose();
    } catch {
      toast.error('Failed to save link. Please try again.');
    }
  };

  const handleClear = async () => {
    try {
      await updateLink.mutateAsync({
        index,
        displayLabel: '',
        url: '',
      });
      toast.success('Link cleared');
      onClose();
    } catch {
      toast.error('Failed to clear link. Please try again.');
    }
  };

  const isEditing = !!link.url.trim();

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="bg-app-modal border-app-border text-foreground rounded-2xl max-w-sm mx-auto">
        <DialogHeader>
          <DialogTitle className="text-app-title font-display text-xl">
            {isEditing ? `Edit Link ${index + 1}` : `Add Link ${index + 1}`}
          </DialogTitle>
          <DialogDescription className="text-app-subtitle text-sm">
            {isEditing
              ? 'Update the URL or label for this slot.'
              : 'Enter a URL to add to this slot. A label is optional.'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 py-2">
          {/* URL Field */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="url" className="text-app-subtitle text-xs font-semibold uppercase tracking-wide flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" />
              URL <span className="text-accent-amber">*</span>
            </Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (urlError) validateUrl(e.target.value);
              }}
              onBlur={() => validateUrl(url)}
              className={`bg-app-input border-app-border text-foreground placeholder:text-app-subtitle/50 rounded-xl h-11 focus-visible:ring-accent-teal ${
                urlError ? 'border-destructive focus-visible:ring-destructive' : ''
              }`}
              autoFocus
            />
            {urlError && (
              <p className="text-destructive text-xs flex items-center gap-1">
                <X className="w-3 h-3" /> {urlError}
              </p>
            )}
          </div>

          {/* Label Field */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="label" className="text-app-subtitle text-xs font-semibold uppercase tracking-wide flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Display Label <span className="text-app-subtitle/50 font-normal normal-case">(optional)</span>
            </Label>
            <Input
              id="label"
              type="text"
              placeholder="e.g. My Website"
              value={displayLabel}
              onChange={(e) => setDisplayLabel(e.target.value)}
              className="bg-app-input border-app-border text-foreground placeholder:text-app-subtitle/50 rounded-xl h-11 focus-visible:ring-accent-teal"
            />
          </div>
        </div>

        <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-between mt-2">
          <div className="flex gap-2 w-full sm:w-auto">
            {isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={updateLink.isPending}
                className="border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive rounded-xl flex-1 sm:flex-none"
              >
                Clear
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={updateLink.isPending}
              className="border-app-border text-app-subtitle hover:bg-app-card-hover rounded-xl flex-1 sm:flex-none"
            >
              Cancel
            </Button>
          </div>
          <Button
            onClick={handleSave}
            disabled={updateLink.isPending}
            className="bg-accent-teal hover:bg-accent-teal/90 text-white rounded-xl font-semibold h-10 flex-1 sm:flex-none"
          >
            {updateLink.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving…
              </>
            ) : (
              'Save Link'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
