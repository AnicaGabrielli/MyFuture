/**
 * Contratos de dados compartilhados entre frontend (Next.js) e backend
 * (NestJS). Não contêm regra de negócio — apenas o formato dos dados que
 * trafegam pela borda da aplicação (requests/responses HTTP).
 */
export interface UserDto {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
}
