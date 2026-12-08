const { finalization } = require("node:process");
const Listing = require("../models/listing");
//Creation of one list entry into the database 
async function createonelist(req,res){
    const listing = req.body;
    if (!listing){
        return res.status(400).json({
            message : "request cannot be empty"
        });
    }
    try{
        const listdb = await Listing.create({...listing,host : req.user.id});
        res.status(201).json({
            message : "Listing was created successfully",
            data : listdb
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "error in the data retrieving"
        });
    }
};
// Getting all the listings from the database
async function getalllist(req,res) {
    const alllists = await Listing.find();
    if (!alllists){
        return res.status(404).json({
            message : "Listings were not found"
        });
    }
    try{
        res.status(200).json({
            message : "All the listings were retrieved",
            data : alllists
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "error in data retrieving"
        });
    }
}
// Get single list from the database 
async function getsinglelist(req,res){
    const listid = req.params.id;
    if (!listid){
        return res.status(400).json({
            message : "request cannot be empty"
        });
    }
    try {
        const singlelist = await Listing.findById(listid);
        if (!singlelist){
            return res.status(404).json({
                message : "list was not found"
            })
        }
        res.status(200).json({
            message : "List was retrieved",
            data : singlelist
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "error in data retrieving"
        });
    }
}
// update list 
async function updatelist(req,res){
    try{
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        if (listing.host.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You cannot update another host's listing"
            });
        }

        Object.assign(listing, req.body);

        await listing.save();
        
        const newlist = await Listing.findByIdAndUpdate(req.params.id,req.body,{
            new : true ,
            runValidators : true
        });
        if (!newlist){
            return res.status(400).json({
                message : "The list was not found"
            });
        }
        res.status(200).json({
            message : "List was updated",
            new_data : newlist
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "Error in the database"
        });
    }
}
//delete a list 
async function deletelist(req,res) {
    try{
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        if (listing.host.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You cannot delete another host's listing"
            });
        }

        await listing.deleteOne();
        const list = await Listing.findByIdAndDelete(req.params.id);
        if (!list){
            return res.status(400).json({
                message : "list was not found"
            });
        }
        res.status(200).json({
            message : "List was deleted successfully"
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "error in the database"
        });
    }
}
async function getMyListings(req, res) {
    try {
        const listings = await Listing.find({
            host: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: listings.length,
            data: listings
        });

    } catch (error) {
        console.log("Get My Listings Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch your listings"
        });
    }
}

module.exports={createonelist,getalllist,getsinglelist,updatelist,deletelist,getMyListings};