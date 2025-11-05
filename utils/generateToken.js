res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // only HTTPS in production
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // allow cross-site cookies in prod
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
  