const checkLogin = (req,res,abc)=>{
    let isLogin = false
    if(isLogin){
        abc()
    }else{
        res.send("Login First")
    }
}


module.exports=checkLogin