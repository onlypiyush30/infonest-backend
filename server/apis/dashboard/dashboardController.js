const categoryModel = require('../category/categoryModel')

const dashboard = async  (req, res)=>{
    let totalCategories = await categoryModel.countDocuments({status:true})

    res.send({
        success:true,
        status:200, 
        message:"Dashboard",
        data:{
            totalCategories:totalCategories,
        }
    })

}

module.exports = {dashboard}