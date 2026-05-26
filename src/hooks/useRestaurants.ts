"use client";

import { useState, useEffect, useCallback } from "react";
import { Restaurant } from "@/types";

const MOCK_LOCATION = { lat: -36.8485, lng: 174.7633 };

async function fetchFromApi(): Promise<Restaurant[]> {
  const { lat, lng } = MOCK_LOCATION;
  const res = await fetch(`/api?lat=${lat}&lng=${lng}&radius=1000`);
  if (!res.ok) throw new Error("Failed to fetch restaurants");
  const data = await res.json();
  return data.restaurants;
}

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial load
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchFromApi();

        if (!cancelled) setRestaurants(data);
      } catch (e) {
        if (!cancelled) setError("Failed to load restaurants: " + e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Manual refetch
  const refetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchFromApi();
      setRestaurants(data);
    } catch (e) {
      setError("Failed to load restaurants: " + e);
    } finally {
      setLoading(false);
    }
  }, []);

  return { restaurants, setRestaurants, loading, error, refetch };
}
