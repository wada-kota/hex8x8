import type { FC } from 'react';
import { icons, type IconName } from './index';

interface Props {
  className?: string;

  /**
   * アイコン名
   */
  icon: IconName;

  /**
   * e.g. #123456
   */
  color?: string;

  /**
   * px 単位
   * デフォルト: 14px
   */
  size?: number;
}

/**
 * 汎用アイコンコンポーネント
 * Lucide アイコンを一元管理する
 */
export const Icon: FC<Props> = ({ className, icon, color, size = 14 }) => {
  const LucideIcon = icons[icon];

  return <LucideIcon className={className} width={size} height={size} color={color} />;
};
