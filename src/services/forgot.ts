import { API } from './api';

export async function ForgotRequest(email: string) {
  const res = await API.post('forgot', { email });
  return res.data;
}
