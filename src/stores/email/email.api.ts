import setupAxios from '@/utils/axios';

const axiosInstance = setupAxios();

export async function contactUsAPI({
  email,
  message,
}: {
  email: string;
  message: string;
}): Promise<{ emailSucceeded: boolean }> {
  const res = await axiosInstance.post<{ emailSucceeded: boolean }>('/v1/email/contactUs', {
    data: { email, message },
  });
  return res.data;
}
