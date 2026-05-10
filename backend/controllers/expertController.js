const Expert = require("../models/Expert");

exports.getExperts = async (req, res) => {
  try {
    const { page = 1, search = "", category = "" } = req.query;

    const limit = 5;

    const query = {
      name: {
        $regex: search,
        $options: "i",
      },
    };

    if (category) {
      query.category = category;
    }

    const experts = await Expert.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(experts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);

    res.json(expert);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
