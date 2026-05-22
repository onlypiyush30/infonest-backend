const jwt = require('jsonwebtoken')
const SECRET = '2387U^&*W*&^E&()&*@((HNsd98w72e'

const check = (req, res, next)=>{
    let token = req.headers['authorization']

    if(!!token){
        jwt.verify(token, SECRET, (err, data)=>{
            if(err){
                res.send({
                    success:false,
                    status:403,
                    message:"Forbidden Error, Token Incorrect"
                })
            }else{
                console.log(data)
                req.decoded = data
                next()
            }
        })
    }
    else{
        res.send({success:false,
            status:404,
            message:"No Token Found"
        })
    }
}


module.exports = check