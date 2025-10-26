import {
  Dice5Icon,
  DownloadIcon,
  PaletteIcon,
  Redo2Icon,
  Settings2Icon,
  Undo2Icon,
} from 'lucide-react';

export const icons = {
  dice: Dice5Icon,
  download: DownloadIcon,
  palette: PaletteIcon,
  redo: Redo2Icon,
  setting: Settings2Icon,
  undo: Undo2Icon,
};

export type IconName = keyof typeof icons;
