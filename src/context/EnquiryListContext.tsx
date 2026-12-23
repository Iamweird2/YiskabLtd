import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export interface EnquiryItem {
  id: string;
  label: string;
  category: string;
  details?: string;
}

interface EnquiryListContextValue {
  items: EnquiryItem[];
  addItem: (item: EnquiryItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  hasItem: (id: string) => boolean;
}

const STORAGE_KEY = 'yiskab_enquiry_list_v1';

const EnquiryListContext = createContext<EnquiryListContextValue | null>(null);

function loadStoredItems(): EnquiryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is EnquiryItem =>
        Boolean(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.label === 'string' &&
        typeof entry.category === 'string'
    );
  } catch {
    return [];
  }
}

export function EnquiryListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>(() => loadStoredItems());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or privacy restrictions
    }
  }, [items]);

  const addItem = useCallback((item: EnquiryItem) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === item.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = item;
        return updated;
      }
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const hasItem = useCallback(
    (id: string) => items.some((entry) => entry.id === id),
    [items]
  );

  return (
    <EnquiryListContext.Provider
      value={{ items, addItem, removeItem, clearItems, hasItem }}
    >
      {children}
    </EnquiryListContext.Provider>
  );
}

export function useEnquiryList() {
  const ctx = useContext(EnquiryListContext);
  if (!ctx) {
    throw new Error('useEnquiryList must be used inside EnquiryListProvider');
  }
  return ctx;
}
