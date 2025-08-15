
function checkMillionDollarIdea(req, res, next) {
  const { numWeeks, weeklyRevenue } = req.body || {};
  const weeks = Number(numWeeks);
  const revenue = Number(weeklyRevenue);

  if (!Number.isFinite(weeks) || !Number.isFinite(revenue) || weeks <= 0 || revenue <= 0) {
    return res.status(400).send();
  }
  if (weeks * revenue < 1000000) {
    return res.status(400).send();
  }
  next();
}

module.exports = checkMillionDollarIdea;
