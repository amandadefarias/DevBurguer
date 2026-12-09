const adminMiddleware = (request, response, next) => {
  const isUserAdmin = request.userIsAdmin;

  if (!isUserAdmin) {
    return response.status(403).json({ error: 'User is not an admin' });
  }

  return next();
};

export default adminMiddleware;
