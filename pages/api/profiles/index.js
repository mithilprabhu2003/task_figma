import profiles from '../../../data/profiles';

export default function handler(req, res) {
  res.status(200).json(profiles);
}
