import { API } from './api';

export async function RegisterRequest({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await API.post('register', { name, email, password });
  return res.data;
}
