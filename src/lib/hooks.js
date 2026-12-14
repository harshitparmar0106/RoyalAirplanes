import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from './supabase';
import {
  products as staticProducts,
  galleryData as staticGallery,
  sliderImages as staticSlider,
} from '../assets/data.js';
import {
  normalizeProduct,
  normalizeGalleryItem,
  normalizeSliderImage,
  matchesProductKey,
} from './normalize';

const fallbackProducts = staticProducts.map(normalizeProduct);
const fallbackGallery = staticGallery.map(normalizeGalleryItem);
const fallbackSlider = staticSlider.map(normalizeSliderImage);

export function useProducts() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProducts(fallbackProducts);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error: queryError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (queryError) throw queryError;
      const normalized = (data ?? []).map(normalizeProduct);
      setProducts(normalized.length > 0 ? normalized : fallbackProducts);
      setError(null);
    } catch (err) {
      console.error('Error fetching products, using static data:', err);
      setProducts(fallbackProducts);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}

export function useProduct(key) {
  const { products, loading, error } = useProducts();
  const product = useMemo(
    () => products.find((item) => matchesProductKey(item, key)) ?? null,
    [products, key],
  );

  return { product, loading, error, notFound: !loading && !product };
}

export function useGallery() {
  const [gallery, setGallery] = useState(fallbackGallery);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const fetchGallery = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setGallery(fallbackGallery);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      const normalized = (data ?? []).map(normalizeGalleryItem);
      setGallery(normalized.length > 0 ? normalized : fallbackGallery);
    } catch (err) {
      console.error('Error fetching gallery, using static data:', err);
      setGallery(fallbackGallery);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  return { gallery, loading, refetch: fetchGallery };
}

export function useSliderImages() {
  const [sliderImages, setSliderImages] = useState(fallbackSlider);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const fetchSlider = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setSliderImages(fallbackSlider);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('slider_images')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      const normalized = (data ?? []).map(normalizeSliderImage);
      setSliderImages(normalized.length > 0 ? normalized : fallbackSlider);
    } catch (err) {
      console.error('Error fetching slider images, using static data:', err);
      setSliderImages(fallbackSlider);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSlider();
  }, [fetchSlider]);

  return { sliderImages, loading, refetch: fetchSlider };
}
