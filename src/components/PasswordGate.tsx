import React, { useState } from 'react';

// SHA-256 hash of the password; the plain-text password is not stored in the code.
const PASSWORD_HASH = 'dcd0511efbb6014f7b25743141449965d7a35ff33660bd549ab2489290de1ee2';
const STORAGE_KEY = 'trip-unlocked';

const sha256 = async (text: string): Promise<string> => {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

export const PasswordGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(STORAGE_KEY) === PASSWORD_HASH);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  if (unlocked) return <>{children}</>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((await sha256(value)) === PASSWORD_HASH) {
      sessionStorage.setItem(STORAGE_KEY, PASSWORD_HASH);
      setUnlocked(true);
    } else {
      setError(true);
      setValue('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2b2b2b] px-4">
      <form onSubmit={submit} className="w-full max-w-xs flex flex-col gap-3">
        <input
          type="password"
          autoFocus
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
          placeholder="Password"
          aria-label="Password"
          className="w-full rounded-md bg-[#3a3a3a] px-4 py-3 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-gray-500"
        />
        {error && <p className="text-sm text-red-400">Incorrect password</p>}
        <button
          type="submit"
          className="rounded-md bg-gray-200 px-4 py-3 font-medium text-[#2b2b2b] hover:bg-white"
        >
          Enter
        </button>
      </form>
    </div>
  );
};
