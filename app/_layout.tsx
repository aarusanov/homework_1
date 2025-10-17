import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { Suspense } from 'react';

import { CircularLoading } from '@/components/CircularLoading';
import { DatabaseProvider } from '@/database';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

export default function RootLayout() {
  return (
    <Suspense fallback={<CircularLoading />}>
      <DatabaseProvider>
        <QueryClientProvider client={queryClient}>
          <Stack>
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
          </Stack>
        </QueryClientProvider>
      </DatabaseProvider>
    </Suspense>
  );
}
