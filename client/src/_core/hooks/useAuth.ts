export function useAuth(_options?: any) {
  const mockUser = { id: 1, name: "Demo User", email: "demo@tradeos.ai", role: "admin" };
  return {
    user: mockUser,
    loading: false,
    error: null,
    isAuthenticated: true,
    refresh: () => Promise.resolve(),
    logout: () => Promise.resolve(),
  };
}
