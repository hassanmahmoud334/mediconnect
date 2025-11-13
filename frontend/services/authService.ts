import api from "./api";

export const authService = {
  login: async (username: string, password: string) => {
    // Send username instead of email
    const { data } = await api.post("/auth/token/", { username, password });
    const access = data.access;
    const refresh = data.refresh;

    // Fetch user details
    const userRes = await api.get("/users/me/", {
      headers: { Authorization: `Bearer ${access}` },
    });

    return { access, refresh, user: userRes.data };
  },

  register: async (userData: any) => {
    await api.post("/users/register/", userData);
  },
};
