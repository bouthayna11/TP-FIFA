const FREE = ["LOGIN", "LOGOUT", "REGISTER", "SET_LEAGUES"];

const loggerMiddleware = (store) => (next) => (action) => {
  if (typeof action === "function") return next(action);

  const { isAuthenticated } = store.getState().auth;
  if (!isAuthenticated && !FREE.includes(action.type)) {
    console.warn("Utilisateur non connecté : redirection vers /login");
    if (!["/login", "/register"].includes(window.location.pathname)) {
      window.location.href = "/login";
    }
    return;
  }

  console.log("Action", action);
  console.log("previous state:", store.getState());
  const result = next(action);
  console.log("next state:", store.getState());
  return result;
};

export default loggerMiddleware;
