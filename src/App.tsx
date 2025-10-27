import { ClerkProvider, SignedIn, SignedOut } from '@clerk/clerk-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import LandingPage from './components/LandingPage'
import Dashboard from './components/Dashboard'
import ErrorBoundary from './components/ui/ErrorBoundary'
import './styles/markdown.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5000,
    },
  },
})

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key")
}

function App() {


  return (
    <ErrorBoundary>
      <ClerkProvider
        publishableKey={PUBLISHABLE_KEY}
        afterSignOutUrl="/"
        appearance={{
          variables: {
            colorPrimary: '#27272a',
            colorBackground: '#09090b',
            colorInputBackground: '#18181b',
            colorInputText: '#f4f4f5',
            colorText: '#f4f4f5',
            colorTextSecondary: '#a1a1aa',
            colorNeutral: '#18181b',
            colorDanger: '#ef4444',
            colorSuccess: '#22c55e',
            colorWarning: '#f59e0b',
            borderRadius: '0.75rem',
          },
          elements: {
            card: 'bg-zinc-900 border border-zinc-800 shadow-xl',
            headerTitle: 'text-zinc-100',
            headerSubtitle: 'text-zinc-400',
            socialButtonsBlockButton: 'bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-zinc-700',
            formButtonPrimary: 'bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border-zinc-700',
            formFieldInput: 'bg-zinc-800 border-zinc-700 text-zinc-100 focus:border-zinc-600',
            formFieldLabel: 'text-zinc-300',
            identityPreviewText: 'text-zinc-100',
            identityPreviewEditButton: 'text-zinc-400 hover:text-zinc-100',
            footerActionText: 'text-zinc-400',
            footerActionLink: 'text-zinc-100 hover:text-zinc-200',
          }
        }}
      >
        <QueryClientProvider client={queryClient}>
          <SignedOut>
            <LandingPage />
          </SignedOut>
          <SignedIn>
            <Dashboard />
          </SignedIn>
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ClerkProvider>
    </ErrorBoundary>
  )
}

export default App
