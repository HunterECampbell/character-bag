import Vue from "vue";
import VueRouter from "vue-router";
const { OAuth2Client } = require("google-auth-library");

import Login from "@/views/Login.vue";
import Settings from "@/views/Settings.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Login",
    component: Login,
  },
  {
    path: "/Settings",
    name: "Settings",
    component: Settings,
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

const client = new OAuth2Client(process.env.VUE_APP_GOOGLE_CLIENT_ID);
async function verify() {
  try {
    const ticket = await client.verifyIdToken({
      idToken:
        "eyJhbGciOiJSUzI1NiIsImtpZCI6IjMzZmY1YWYxMmQ3NjY2YzU4Zjk5NTZlNjVlNDZjOWMwMmVmOGU3NDIiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJhY2NvdW50cy5nb29nbGUuY29tIiwiYXpwIjoiNTkzNTY5MDE0MDQ0LWJkYzlwZDE2NWwzNGswdnRnYzFxdWwzNnR0bDd0OHE1LmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tIiwiYXVkIjoiNTkzNTY5MDE0MDQ0LWJkYzlwZDE2NWwzNGswdnRnYzFxdWwzNnR0bDd0OHE1LmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tIiwic3ViIjoiMTE3MjA3NTEwNDAwNDExNjIzMjQwIiwiZW1haWwiOiJoY251cmV0aEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiYXRfaGFzaCI6InF0WTBYNGxJbXVCWlg5YVlKM3VBaGciLCJuYW1lIjoiSHVudGVyIENhbXBiZWxsIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hLS9BT2gxNEdqMlpKbGl4YmRKazhDdEdyTmlEMGg3TnI1TEtXOExVVXdUMGVVaUxBPXM5Ni1jIiwiZ2l2ZW5fbmFtZSI6Ikh1bnRlciIsImZhbWlseV9uYW1lIjoiQ2FtcGJlbGwiLCJsb2NhbGUiOiJlbiIsImlhdCI6MTY0MjIwNjQ5MSwiZXhwIjoxNjQyMjEwMDkxLCJqdGkiOiIxYWZhOTk2NTYxOTE0OWE4OWY1NzYxZmY0YzExNTAzYjJhYjMwOTlhIn0.httfJlu2-KKVinksWvpew9fjX9Ur9Epzyu671OiaZ3PTl1NHF8dXh1jGy7CGQ_s_FVqMPEDjShcY-4_aQMwtzHTCW_97mYu8FusE6PowcxynJz-SlNR7wN6jdbNfO2KmbrgYV5Tmm-6p_666EXMaxa6gOLo4uSgW8fCGFLcoeXGJ9nLyPjR6LGPa8DmEHoHNjI9y4FqyFY54IKPqZd8TRUBewMxdNCo7hMaOfUfSCFtIGtrLPCIDX6o42YZ38M5pLsCn1WKJvHyPQQl_j-zyDqibipj55g-188CeHmoBTtPJ-sS0dLApA4XRwBem31EEOznzRTYk-k7zdy1_RPQpRQ", //localStorage.characterBagToken,
      audience: process.env.VUE_APP_GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (payload) return true;
  } catch (error) {
    console.error("Invalid Token", error);
    return false;
  }
  // const userid = payload["sub"]; // TODO: Send to backend for DB - Include username and email
}

router.beforeEach(async (to, from, next) => {
  const isAuthenticated = await verify();
  if (to.name !== "Login" && !isAuthenticated) next({ name: "Login" });
  else next();
});

export default router;
