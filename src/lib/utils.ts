import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function normalizeFontFamily(fontFamily?: string): string {
  if (!fontFamily) return 'system-ui, sans-serif';
  // 移除引号
  const cleaned = fontFamily.replace(/['"]/g, '');
  // 如果是字体名称，转换为 CSS font-family 格式
  if (!cleaned.includes(',')) {
    return `"${cleaned}", system-ui, sans-serif`;
  }
  return cleaned;
}
