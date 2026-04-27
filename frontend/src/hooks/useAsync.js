import { useState, useCallback } from 'react';

export const useAsync = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (asyncFn, { onSuccess, onError } = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      onSuccess?.(result);
      return result;
    } catch (err) {
      const msg = err.message || 'An error occurred';
      setError(msg);
      onError?.(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, execute };
};
