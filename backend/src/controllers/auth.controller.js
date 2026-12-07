export async function checkAuth(req, res) {
  if (req.user) {
    res.status(200).json({ ok: true, user: req.user });
  }

  res.status(200).json(req.user);
}
