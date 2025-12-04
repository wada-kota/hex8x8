import {
  CodeIcon,
  Dice5Icon,
  DownloadIcon,
  PaletteIcon,
  Redo2Icon,
  Settings2Icon,
  Share,
  Trash2,
  Undo2Icon,
} from 'lucide-react';

export const icons = {
  code: CodeIcon,
  dice: Dice5Icon,
  download: DownloadIcon,
  palette: PaletteIcon,
  redo: Redo2Icon,
  setting: Settings2Icon,
  share: Share,
  trash: Trash2,
  undo: Undo2Icon,
};

export type IconName = keyof typeof icons;
