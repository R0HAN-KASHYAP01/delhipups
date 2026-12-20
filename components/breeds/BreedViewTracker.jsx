"use client";

import { useEffect } from "react";
import { createClient } from "../../lib/supabase/client";

export default function BreedViewTracker({ breedId }) {
  useEffect(() => {
    const key = `breed-viewed:${breedId}`;

    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Storage is blocked (private mode, etc.). Count the view anyway.
    }

    createClient()
      .rpc("increment_breed_views", { p_breed_id: breedId })
      .then(({ error }) => {
        if (error) console.error("View count failed:", error.message);
      });
  }, [breedId]);

  return null;
}