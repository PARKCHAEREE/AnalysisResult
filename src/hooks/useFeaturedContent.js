import { useEffect, useState } from 'react';

import { fetchFeaturedContent } from '../services/api';

export default function useFeaturedContent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchFeaturedContent().then((payload) => {
      if (isMounted) {
        setData(payload);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { data, loading };
}
