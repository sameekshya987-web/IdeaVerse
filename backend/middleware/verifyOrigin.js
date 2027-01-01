const verifyOrigin = (req, res, next) => {
  const origin = req.get("origin");
  const clientOrigin = process.env.CLIENT_URL || "http://localhost:5173";

  if (origin && origin !== clientOrigin) {
    return res.status(403).json({
      success: false,
      message: "Request origin is not allowed"
    });
  }

  return next();
};

export default verifyOrigin;
