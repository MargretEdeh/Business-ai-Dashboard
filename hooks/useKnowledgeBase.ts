"use client";
import { useState, useCallback } from "react";
import { listAllKbs, createKb, deleteKb } from "@/lib/api/kb";
import type { KbResponse } from "@/types";

export function useKnowledgeBase() {
  const [kbs, setKbs] = useState<KbResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listAllKbs();
      setKbs(data.all_available_kb);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load knowledge bases");
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (name: string, description: string) => {
    const kb = await createKb({ kb_display_name: name, kb_description: description });
    setKbs((prev) => [...prev, kb]);
    return kb;
  }, []);

  const remove = useCallback(async (kb_id: string) => {
    await deleteKb(kb_id);
    setKbs((prev) => prev.filter((kb) => kb.kb_id !== kb_id));
  }, []);

  return { kbs, loading, error, fetchAll, create, remove };
}
