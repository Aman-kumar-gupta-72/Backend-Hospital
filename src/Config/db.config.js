import mangoose from "mongoose"

export const ConectDb= async()=>{
    try {
        console.log("🚀 Database ko jagaya ja raha hai, chai pilao...");
        await mangoose.connect(process.env.MONGO_URL)
        console.log(`👏 db jag gaya or ready hai👌👌👌👌👌:${mangoose.connection.host}`);
        
    } catch (error) {
     console.log(`🤬🤬 nai hobaou jo: `, error.message);
        
    }

}