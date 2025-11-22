import { Suspense } from 'react';

import { Home } from '@/screens/Home';
import Loading from './loading';

export default function HomePage() {
  return (
    <Suspense fallback={<Loading />}>
      <Home />
    </Suspense>
  );
}
