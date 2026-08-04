import { create } from 'zustand';

export type WalletStatus = 'disconnected' | 'connecting' | 'connected' | 'wrong-network' | 'error';

interface WalletState {
  account: string | null;
  chainId: string | null;
  status: WalletStatus;
  error: string;
  mrtBalance: number;
  setAccount: (account: string | null) => void;
  setChainId: (chainId: string | null) => void;
  setStatus: (status: WalletStatus) => void;
  setError: (error: string) => void;
  setMrtBalance: (balance: number) => void;
  reset: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  account: null,
  chainId: null,
  status: 'disconnected',
  error: '',
  mrtBalance: 0,
  setAccount: (account) => set({ account, status: account ? 'connected' : 'disconnected', error: '' }),
  setChainId: (chainId) => set({ chainId }),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error, status: error ? 'error' : 'disconnected' }),
  setMrtBalance: (mrtBalance) => set({ mrtBalance }),
  reset: () => set({ account: null, chainId: null, status: 'disconnected', error: '', mrtBalance: 0 }),
}));
