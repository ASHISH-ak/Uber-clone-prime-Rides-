const usermodel = require("../db/models/user.model");


module.exports.registerUser = async (req, res, next) => {
  console.log("this is register page fun");
  console.log(req.body);

  const { fullname, email, password } = req.body;

  const isUserExist = await usermodel.findOne({email});
  if(isUserExist){
      return res.status(400).json({ message:"User Already Exists" });
  }
  const hashPassword = await usermodel.hashPassword(password);

  try {
      const user = await usermodel.create({
          fullname: {
              firstname: fullname.firstname,
              lastname: fullname.lastname
          },
          email: email,
          password: hashPassword
      });

      res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
      res.status(500).json({ message: "Error registering user", error: error.message });
  }
};



module.exports.login = async (req,res,next) =>{
    console.log("login ");

    const {email,password} = req.body;
    const user = await usermodel.findOne({email}).select("+password");

    if(!user){
       return res.status(500).json({message:"email or password is invalid"});
    }
    const isMatch = await user.comparePassword(password);

    if(!isMatch){
        return res.status(404).json({message:"email or password is invalid"});
    }

    const token =  user.generateAuthToken();

    res.cookie('token',token);

    res.status(201).json({token,user});

}

module.exports.profile = async (req,res,next)=>{
    console.log("this is from controller", req.user);
    res.status(201).json(req.user);
}

module.exports.logoutUser = async (req, res, next) => {
    res.clearCookie('token');
    const token = req.cookies.token || req.headers.authorization.split(' ')[ 1 ];

    res.status(200).json({ message: 'Logged out' });

}