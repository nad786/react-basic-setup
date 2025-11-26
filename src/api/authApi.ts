

export interface LoginPayload {
  email: string;
  password: string;
}

export const loginApi = () => {
//   return api.post("/auth/login", payload);
    return new Promise<{ data: { token: string; user: { role: string } } }>((resolve) => {
        setTimeout(() => {
            resolve({ data: { user: { role: "admin" }, token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30' } });
        }, 1000);
    });
};
