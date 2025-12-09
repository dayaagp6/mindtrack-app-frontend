import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    // Redirigir a splash inmediatamente
    router.replace('/splash' as any);
  }, [router]);

  return null;
}

