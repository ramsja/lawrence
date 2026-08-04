import { create } from "zustand";

export type WalletStatus = "disconnected" | "connecting" | "connected" | "wrong-network" | "error";

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener: (event: string, handler: (...args: unknown[]) => void) => void;
}

function getEthereum(): EthereumProvider | undefined {
  return (window as unknown as { ethereum?: EthereumProvider }).ethereum;
}

interface WalletState {
  address: string | null;
  status: WalletStatus;
  chainId: number | null;
  balance: string | null;
  mrtBalance: string | null;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchNetwork: () => Promise<void>;
  setAddress: (addr: string | null) => void;
  setMrtBalance: (bal: string | null) => void;
}

const POLYGON_CHAIN_ID = 137;
const POLYGON_CHAIN_HEX = "0x89";

export const useWalletStore = create<WalletState>((set) => ({
  address: null,
  status: "disconnected",
  chainId: null,
  balance: null,
  mrtBalance: null,
  error: null,

  connect: async () => {
    const ethereum = getEthereum();
    if (!ethereum) {
      window.open("https://metamask.io/download/", "_blank");
      return;
    }
    set({ status: "connecting", error: null });
    try {
      const accounts = (await ethereum.request({
        method: "eth_requestAccounts",
      })) as string[];
      const chainId = (await ethereum.request({
        method: "eth_chainId",
      })) as string;
      const numChainId = parseInt(chainId, 16);

      if (numChainId !== POLYGON_CHAIN_ID) {
        set({
          address: accounts[0],
          chainId: numChainId,
          status: "wrong-network",
        });
      } else {
        set({
          address: accounts[0],
          chainId: numChainId,
          status: "connected",
          balance: "0.00",
        });
      }
    } catch (err) {
      set({
        status: "error",
        error: err instanceof Error ? err.message : "Connection failed",
      });
    }
  },

  disconnect: () => {
    set({
      address: null,
      status: "disconnected",
      chainId: null,
      balance: null,
      error: null,
    });
  },

  switchNetwork: async () => {
    const ethereum = getEthereum();
    if (!ethereum) return;
    try {
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: POLYGON_CHAIN_HEX }],
      });
      set((state) => ({
        chainId: POLYGON_CHAIN_ID,
        status: state.address ? "connected" : "disconnected",
      }));
    } catch {
      set({
        status: "error",
        error: "Failed to switch network",
      });
    }
  },

  setAddress: (addr) => set({ address: addr }),
  setMrtBalance: (bal) => set({ mrtBalance: bal }),
}));
