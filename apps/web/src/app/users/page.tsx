'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@myfuture/ui';
import type { CreateUserDto, UserDto } from '@myfuture/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

/**
 * Página de exemplo que consome, no frontend, os mesmos contratos
 * (`@myfuture/types`) e componentes (`@myfuture/ui`) compartilhados com o
 * backend NestJS — demonstrando o reaproveitamento entre apps do monorepo.
 */
export default function UsersPage() {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function loadUsers() {
    const response = await fetch(`${API_URL}/users`);
    if (response.ok) {
      setUsers(await response.json());
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const payload: CreateUserDto = { name, email };
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setError(body?.message ?? 'Não foi possível criar o usuário.');
      return;
    }

    setName('');
    setEmail('');
    await loadUsers();
  }

  return (
    <main style={{ padding: '2rem', maxWidth: 480 }}>
      <h1>Usuários</h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nome"
          required
        />
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="E-mail"
          type="email"
          required
        />
        <Button type="submit">Criar usuário</Button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </main>
  );
}
