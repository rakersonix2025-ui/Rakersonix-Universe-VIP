import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type PaymentMethodKey = "paypal" | "bank" | "stripe";

export type PaypalSettings = {
  email: string;
  verified: boolean;
  accountStatus: "Active" | "Inactive" | "Pending";
};

export type BankSettings = {
  holderName: string;
  iban: string;
  swift: string;
  bankName: string;
  country: string;
  verified: boolean;
};

export type StripeSettings = {
  accountId: string;
  verified: boolean;
  connected: boolean;
};

export type AuditEntry = {
  id: string;
  timestamp: string;
  action: string;
  method: string;
  field?: string;
};

export type PayoutState = {
  paypal: PaypalSettings | null;
  bank: BankSettings | null;
  stripe: StripeSettings | null;
  defaultMethod: PaymentMethodKey | null;
  auditLog: AuditEntry[];
};

type PayoutContextType = {
  payout: PayoutState;
  savePaypal: (data: PaypalSettings) => Promise<void>;
  saveBank: (data: BankSettings) => Promise<void>;
  saveStripe: (data: StripeSettings) => Promise<void>;
  removeMethod: (method: PaymentMethodKey) => Promise<void>;
  setDefaultMethod: (method: PaymentMethodKey) => Promise<void>;
  verifyMethod: (method: PaymentMethodKey) => Promise<void>;
  loading: boolean;
};

const STORAGE_KEY = "@rakersonix_founder_payout_v1";

const defaultState: PayoutState = {
  paypal: null,
  bank: null,
  stripe: null,
  defaultMethod: null,
  auditLog: [],
};

const PayoutContext = createContext<PayoutContextType>({
  payout: defaultState,
  savePaypal: async () => {},
  saveBank: async () => {},
  saveStripe: async () => {},
  removeMethod: async () => {},
  setDefaultMethod: async () => {},
  verifyMethod: async () => {},
  loading: true,
});

function makeAuditEntry(action: string, method: string, field?: string): AuditEntry {
  return {
    id: Date.now().toString(),
    timestamp: new Date().toLocaleString("pl-PL"),
    action,
    method,
    field,
  };
}

export function PayoutProvider({ children }: { children: React.ReactNode }) {
  const [payout, setPayout] = useState<PayoutState>(defaultState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setPayout(JSON.parse(raw));
        } catch {}
      }
      setLoading(false);
    });
  }, []);

  const persist = useCallback(async (next: PayoutState) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setPayout(next);
  }, []);

  const addAudit = (state: PayoutState, entry: AuditEntry): PayoutState => ({
    ...state,
    auditLog: [entry, ...state.auditLog].slice(0, 50),
  });

  const savePaypal = useCallback(
    async (data: PaypalSettings) => {
      setPayout((prev) => {
        const isNew = !prev.paypal;
        const entry = makeAuditEntry(isNew ? "ADDED" : "UPDATED", "PayPal", "email");
        const next = addAudit(
          { ...prev, paypal: data, defaultMethod: prev.defaultMethod ?? "paypal" },
          entry
        );
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const saveBank = useCallback(
    async (data: BankSettings) => {
      setPayout((prev) => {
        const isNew = !prev.bank;
        const entry = makeAuditEntry(isNew ? "ADDED" : "UPDATED", "Bank Transfer", "IBAN");
        const next = addAudit(
          { ...prev, bank: data, defaultMethod: prev.defaultMethod ?? "bank" },
          entry
        );
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const saveStripe = useCallback(
    async (data: StripeSettings) => {
      setPayout((prev) => {
        const isNew = !prev.stripe;
        const entry = makeAuditEntry(
          isNew ? "CONNECTED" : "UPDATED",
          "Stripe",
          "accountId"
        );
        const next = addAudit(
          { ...prev, stripe: data, defaultMethod: prev.defaultMethod ?? "stripe" },
          entry
        );
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const removeMethod = useCallback(
    async (method: PaymentMethodKey) => {
      setPayout((prev) => {
        const entry = makeAuditEntry("REMOVED", method.toUpperCase());
        const next = addAudit(
          {
            ...prev,
            [method]: null,
            defaultMethod: prev.defaultMethod === method ? null : prev.defaultMethod,
          },
          entry
        );
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const setDefaultMethod = useCallback(
    async (method: PaymentMethodKey) => {
      setPayout((prev) => {
        const entry = makeAuditEntry("SET_DEFAULT", method.toUpperCase());
        const next = addAudit({ ...prev, defaultMethod: method }, entry);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const verifyMethod = useCallback(
    async (method: PaymentMethodKey) => {
      setPayout((prev) => {
        const entry = makeAuditEntry("VERIFIED", method.toUpperCase());
        const updated = { ...prev };
        if (method === "paypal" && updated.paypal) {
          updated.paypal = { ...updated.paypal, verified: true, accountStatus: "Active" };
        } else if (method === "bank" && updated.bank) {
          updated.bank = { ...updated.bank, verified: true };
        } else if (method === "stripe" && updated.stripe) {
          updated.stripe = { ...updated.stripe, verified: true };
        }
        const next = addAudit(updated, entry);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  return (
    <PayoutContext.Provider
      value={{
        payout,
        savePaypal,
        saveBank,
        saveStripe,
        removeMethod,
        setDefaultMethod,
        verifyMethod,
        loading,
      }}
    >
      {children}
    </PayoutContext.Provider>
  );
}

export function usePayout() {
  return useContext(PayoutContext);
}

export function maskEmail(email: string): string {
  if (!email) return "";
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const visible = local.slice(0, 2);
  return `${visible}${"*".repeat(Math.max(3, local.length - 2))}@${domain}`;
}

export function maskIban(iban: string): string {
  if (!iban) return "";
  const clean = iban.replace(/\s/g, "");
  if (clean.length <= 4) return clean;
  return clean.slice(0, 2) + " **** **** **** " + clean.slice(-4);
}

export function maskAccountId(id: string): string {
  if (!id) return "";
  if (id.length <= 8) return id;
  return id.slice(0, 4) + "****" + id.slice(-4);
}
