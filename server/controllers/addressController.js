const fields = ['fullName', 'phone', 'street', 'city', 'state', 'pincode'];
const pick = (body) => Object.fromEntries(fields.map((f) => [f, body[f]]));

export const getAddresses = async (req, res) => {
  res.json({ addresses: req.user.addresses });
};

export const addAddress = async (req, res, next) => {
  try {
    req.user.addresses.push(pick(req.body));
    await req.user.save();
    res.status(201).json({ addresses: req.user.addresses });
  } catch (err) {
    next(err);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const address = req.user.addresses.id(req.params.id);
    if (!address) return res.status(404).json({ message: 'Address not found' });
    address.set(pick(req.body));
    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (err) {
    next(err);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    if (!req.user.addresses.id(req.params.id)) return res.status(404).json({ message: 'Address not found' });
    req.user.addresses.pull(req.params.id);
    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (err) {
    next(err);
  }
};