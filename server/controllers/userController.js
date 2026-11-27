exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all the fields",
      });
    }
    let user = await User.findOne({
      email,
    });
    if (user) {
      return res.status(400).json({
        message: "User already registered",
      });
    }
    user = await User.create({
      name,
      email,
      password,
    });

    cookieToken(user, res);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// login - signup of the user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Please fill all the fields",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Email or password is incorrect",
      });
    }
    cookieToken(user, res);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err,
    });
  }
};

// google login
exports.googleLogin = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email is required",
      });
    }
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        password: await bcrypt.hash(Math.random().toString(36).slice(-8), 10),
      });
    }
    cookieToken(user, res);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err,
    });
  }
};

exports.uploadPicture = async (req, res) => {
  const { path } = req.body;
  try {
    let result = await cloudinary.uploader.upload(path, {
      folder: "Airbnb/Users",
    });
    res.status(200).json(result.secure_url);
  } catch (error) {
    console.log(error);
    res.status(500).json(
      {
        message: "Internal Server Error",
      },
      error,
    );
  }
};

// Updating the user
exports.uploadUserDetails = async (req, res) => {
  try {
    const { name, password, email, picture } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      res.status(500).json({
        message: "Internal Server Error",
      });
    }
    user.name = name;
    if (picture && !password) {
      user.picture = picture;
    } else if (password && !picture) {
      user.password = password;
    } else {
      user.picture = picture;
      user.password = password;
    }
    const updatedUser = await user.save();
    cookieToken(updatedUser, res);
  } catch (error) {
    res.status(500).json(
      {
        message: "Internal Server Error",
      },
      error,
    );
  }
};

// logout
exports.logout = async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};
