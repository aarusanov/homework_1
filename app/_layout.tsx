import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { Try } from 'expo-router/build/views/Try';
import { Suspense } from 'react';

import { DatabaseProvider } from '@/database';

import ErrorBoundary from './error';
import Loading from './loading';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

export default function RootLayout() {
  return (
    <Try catch={ErrorBoundary}>
      <Suspense fallback={<Loading />}>
        <DatabaseProvider>
          <QueryClientProvider client={queryClient}>
            <Stack>
              <Stack.Screen
                name="index"
                options={{
                  headerShown: false,
                }}
              />
              <Stack.Screen
                name="marker/[id]"
                options={{
                  headerShown: true,
                }}
              />
            </Stack>
          </QueryClientProvider>
        </DatabaseProvider>
      </Suspense>
    </Try>
  );
}
