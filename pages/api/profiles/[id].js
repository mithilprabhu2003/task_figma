// pages/api/profiles/[id].js
import profiles from "../../../data/profiles";

export default function handler(req, res) {
  const { id } = req.query;
  const profile = profiles.find((p) => p.id.toString() === id);

  if (profile) {
    res.status(200).json(profile);
  } else {
    res.status(404).json({ error: "Profile not found" });
  }
}
