import {useAuthContext} from '../contexts/authcontext';

export function useAuth() {
  return useAuthContext();
}
