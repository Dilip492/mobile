

export async function protectRoute(req , res , next) {

    
    
}

export async function AdminOnly(req , res , next) {

    if(req.user.role !== admin){
        return res.status(403).json({message:"Forbidden Access denied: Admin only"})
    }

    next();

};