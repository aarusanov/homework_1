import { Suspense } from 'react';

import { Marker } from '@/screens/Marker';

import Loading from '../loading';

export default function MarkerEditPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Marker />
    </Suspense>
  );
}
